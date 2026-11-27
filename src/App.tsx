import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  Check,
  Coins,
  Flame,
  Heart,
  Pause,
  Play,
  ShoppingBag,
  Trash2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cafeAudio } from './audio/cafeAudio';
import { CafeBackdrop } from './components/CafeBackdrop';
import { CustomerArt } from './components/CustomerArt';
import { DaySummaryModal } from './components/DaySummaryModal';
import { DrinkArt, IngredientThumb } from './components/DrinkArt';
import { RecipeBookDrawer } from './components/RecipeBookDrawer';
import { ShopModal } from './components/ShopModal';
import { SkillCheckBar } from './components/SkillCheckBar';
import { TitleScreen } from './components/TitleScreen';
import {
  CUSTOMER_POOL,
  DAY_DURATION_SECONDS,
  DECOR_ITEMS,
  DEFAULT_PROGRESS,
  getDayGoal,
  INGREDIENT_LIST,
  INGREDIENTS,
  MAX_CUSTOMER_SLOTS,
  PERFECT_PREP_BONUS,
  RECIPES,
  TRASH_PENALTY_COINS,
  UPGRADES,
} from './data/gameData';
import {
  ActiveSkillCheck,
  CustomerOrder,
  DaySummaryStats,
  DecorId,
  FloatingPopup,
  GameState,
  IngredientId,
  RecipeId,
  SavedProgress,
  UpgradeId,
} from './types/game';

const STORAGE_KEY = 'bingsu_and_brew_save_v1';

function loadProgress(): SavedProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      coins: typeof parsed.coins === 'number' ? Math.max(0, parsed.coins) : DEFAULT_PROGRESS.coins,
      day: typeof parsed.day === 'number' ? Math.max(1, parsed.day) : DEFAULT_PROGRESS.day,
      unlockedRecipes:
        Array.isArray(parsed.unlockedRecipes) && parsed.unlockedRecipes.length > 0
          ? parsed.unlockedRecipes
          : DEFAULT_PROGRESS.unlockedRecipes,
      ownedUpgrades: Array.isArray(parsed.ownedUpgrades) ? parsed.ownedUpgrades : [],
      ownedDecor: Array.isArray(parsed.ownedDecor) ? parsed.ownedDecor : [],
      musicEnabled:
        typeof parsed.musicEnabled === 'boolean' ? parsed.musicEnabled : DEFAULT_PROGRESS.musicEnabled,
      totalOrdersServed:
        typeof parsed.totalOrdersServed === 'number' ? parsed.totalOrdersServed : 0,
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function stepsEqual(a: IngredientId[], b: IngredientId[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (a[i] !== b[i]) return false;
  }
  return true;
}

function formatClock(seconds: number): string {
  const clamped = Math.max(0, Math.ceil(seconds));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export default function App() {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');

  // Shift state
  const [timeLeft, setTimeLeft] = useState<number>(DAY_DURATION_SECONDS);
  const [customers, setCustomers] = useState<CustomerOrder[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string | null>(null);
  const [traySteps, setTraySteps] = useState<IngredientId[]>([]);
  const [trayPerfectCount, setTrayPerfectCount] = useState<number>(0);
  const [traySparkles, setTraySparkles] = useState<boolean>(false);

  // Shift counters
  const [dayRevenue, setDayRevenue] = useState<number>(0);
  const [dayTips, setDayTips] = useState<number>(0);
  const [dayOrdersServed, setDayOrdersServed] = useState<number>(0);
  const [dayPerfectPreps, setDayPerfectPreps] = useState<number>(0);
  const [dayMissed, setDayMissed] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [daySummary, setDaySummary] = useState<DaySummaryStats | null>(null);

  // Overlays & feedback
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [isShopOpen, setIsShopOpen] = useState<boolean>(false);
  const [activeSkillCheck, setActiveSkillCheck] = useState<ActiveSkillCheck | null>(null);
  const [popups, setPopups] = useState<FloatingPopup[]>([]);
  const [helperNotice, setHelperNotice] = useState<string | null>(null);

  const lastSpawnAtRef = useRef<number>(0);
  const noticeTimerRef = useRef<number | null>(null);
  const dayEndedRef = useRef<boolean>(false);

  // Persist progress automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors
    }
  }, [progress]);

  // Manage background Lo-Fi music cleanly
  useEffect(() => {
    if (gameState !== 'TITLE_MENU' && progress.musicEnabled) {
      cafeAudio.startMusic();
    } else {
      cafeAudio.stopMusic();
    }
  }, [gameState, progress.musicEnabled]);

  useEffect(() => {
    return () => {
      cafeAudio.stopMusic();
    };
  }, []);

  const showNotice = useCallback((msg: string) => {
    setHelperNotice(msg);
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current);
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setHelperNotice(null);
    }, 2400);
  }, []);

  const addPopup = useCallback(
    (text: string, tone: FloatingPopup['tone'], xPercent: number, yPercent: number, subtext?: string) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setPopups((prev) => [...prev, { id, text, subtext, tone, xPercent, yPercent }]);
      window.setTimeout(() => {
        setPopups((prev) => prev.filter((p) => p.id !== id));
      }, 1350);
    },
    []
  );

  const spawnCustomer = useCallback(
    (existing: CustomerOrder[]): CustomerOrder | null => {
      const occupiedSlots = new Set(existing.map((c) => c.slotIndex));
      const freeSlots = [0, 1, 2].filter((idx) => !occupiedSlots.has(idx));
      if (freeSlots.length === 0) return null;

      const slotIndex = freeSlots[0];
      const unlocked = progress.unlockedRecipes;
      const recipeId = unlocked[Math.floor(Math.random() * unlocked.length)];
      const appearance = CUSTOMER_POOL[Math.floor(Math.random() * CUSTOMER_POOL.length)];

      // Patience scales gently by recipe complexity and day
      const basePatience = Math.max(22, 34 - (progress.day - 1) * 1.4 + RECIPES[recipeId].steps.length * 2.5);
      return {
        instanceId: `cust-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        slotIndex,
        recipeId,
        appearance,
        patience: basePatience,
        maxPatience: basePatience,
        status: 'waiting',
        arrivedAt: Date.now(),
      };
    },
    [progress.day, progress.unlockedRecipes]
  );

  const startDayShift = useCallback(() => {
    cafeAudio.playClick();
    dayEndedRef.current = false;
    setTimeLeft(DAY_DURATION_SECONDS);
    setTraySteps([]);
    setTrayPerfectCount(0);
    setActiveSkillCheck(null);
    setDayRevenue(0);
    setDayTips(0);
    setDayOrdersServed(0);
    setDayPerfectPreps(0);
    setDayMissed(0);
    setCombo(0);
    setMaxCombo(0);
    setDaySummary(null);
    setIsShopOpen(false);
    setHelperNotice(null);

    const first = spawnCustomer([]);
    setCustomers(first ? [first] : []);
    setSelectedCustomerId(first ? first.instanceId : null);
    lastSpawnAtRef.current = performance.now();
    setGameState('PLAYING');
    if (progress.musicEnabled) {
      cafeAudio.startMusic();
    }
  }, [progress.musicEnabled, spawnCustomer]);

  // Finish day summary
  const finishShift = useCallback(() => {
    if (dayEndedRef.current) return;
    dayEndedRef.current = true;
    cafeAudio.playDayEnd();
    setActiveSkillCheck(null);

    const goal = getDayGoal(progress.day);
    const totalAttempts = dayOrdersServed + dayMissed;
    const rawRatio = totalAttempts > 0 ? dayOrdersServed / totalAttempts : 1;
    const satisfactionRating = Math.min(5, Math.max(2.5, 2.5 + rawRatio * 2.5));

    setDaySummary({
      day: progress.day,
      revenue: dayRevenue,
      goal,
      tipsEarned: dayTips,
      ordersServed: dayOrdersServed,
      perfectPreps: dayPerfectPreps,
      missedCustomers: dayMissed,
      maxCombo,
      satisfactionRating,
    });
    setGameState('ROUND_SUMMARY');
  }, [dayMissed, dayOrdersServed, dayPerfectPreps, dayRevenue, dayTips, maxCombo, progress.day]);

  // Core game loop tick (runs during PLAYING when Shop modal is closed)
  useEffect(() => {
    if (gameState !== 'PLAYING' || isShopOpen) return;

    const hasVinylUpgrade = progress.ownedUpgrades.includes('vinyl_player');
    const patienceDrainMultiplier = hasVinylUpgrade ? 0.75 : 1;
    const spawnIntervalMs = Math.max(3300, 6200 - (progress.day - 1) * 520);

    let lastFrame = performance.now();
    const interval = window.setInterval(() => {
      const now = performance.now();
      const dtSec = Math.min(0.25, (now - lastFrame) / 1000);
      lastFrame = now;

      setTimeLeft((prev) => {
        const next = prev - dtSec;
        if (next <= 0) {
          return 0;
        }
        return next;
      });

      setCustomers((prev) => {
        const updated: CustomerOrder[] = [];
        let missedNow = 0;

        for (const c of prev) {
          if (c.status === 'happy') {
            updated.push(c);
            continue;
          }
          const nextPatience = c.patience - dtSec * patienceDrainMultiplier;
          if (nextPatience <= 0) {
            missedNow += 1;
          } else {
            updated.push({ ...c, patience: nextPatience });
          }
        }

        if (missedNow > 0) {
          setDayMissed((m) => m + missedNow);
          setCombo(0);
          showNotice('A guest left after waiting too long!');
        }

        if (updated.length < MAX_CUSTOMER_SLOTS && now - lastSpawnAtRef.current >= spawnIntervalMs) {
          const spawned = spawnCustomer(updated);
          if (spawned) {
            updated.push(spawned);
            lastSpawnAtRef.current = now;
          }
        }

        return updated;
      });
    }, 100);

    return () => window.clearInterval(interval);
  }, [gameState, isShopOpen, progress.day, progress.ownedUpgrades, showNotice, spawnCustomer]);

  // Trigger end-of-day when clock hits 0
  useEffect(() => {
    if (gameState === 'PLAYING' && timeLeft <= 0) {
      finishShift();
    }
  }, [finishShift, gameState, timeLeft]);

  // Check if current tray matches any waiting customer
  const matchedCustomer = useMemo(() => {
    if (traySteps.length === 0) return null;
    const waiting = customers.filter((c) => c.status === 'waiting');
    if (selectedCustomerId) {
      const selected = waiting.find((c) => c.instanceId === selectedCustomerId);
      if (selected && stepsEqual(traySteps, RECIPES[selected.recipeId].steps)) {
        return selected;
      }
    }
    const matching = waiting
      .filter((c) => stepsEqual(traySteps, RECIPES[c.recipeId].steps))
      .sort((a, b) => a.patience - b.patience);
    return matching[0] ?? null;
  }, [customers, selectedCustomerId, traySteps]);

  // Handle adding an ingredient to the wooden prep tray
  const handleAddIngredient = (id: IngredientId) => {
    if (gameState !== 'PLAYING' || activeSkillCheck) return;
    const ing = INGREDIENTS[id];

    if (traySteps.length === 0 && ing.category !== 'base') {
      cafeAudio.playClick();
      showNotice('Start by choosing a Clear Iced Cup, Ceramic Mug, or Glass Bowl.');
      return;
    }

    if (traySteps.length >= 6) {
      showNotice('Tray is full — serve the order or clear it in the trash bin.');
      return;
    }

    if (ing.category === 'liquid') {
      cafeAudio.playPour();
    } else if (id === 'ice_cubes' || id === 'shaved_ice') {
      cafeAudio.playIce();
    } else {
      cafeAudio.playClick();
    }

    setTraySteps((prev) => [...prev, id]);

    // Trigger Skill Check for frothing, whisking, or shaving ice
    if (ing.skillCheck) {
      const hasIceShaver = progress.ownedUpgrades.includes('ice_shaver');
      const zoneWidth = hasIceShaver ? 0.36 : 0.23;
      const targetStart = 0.38;
      const labelMap = {
        froth: 'Froth Dalgona Foam',
        whisk: 'Whisk Jeju Matcha',
        shave: 'Shave Snow Milk Ice',
      };
      setActiveSkillCheck({
        ingredientId: id,
        kind: ing.skillCheck,
        label: labelMap[ing.skillCheck],
        targetStart,
        targetEnd: targetStart + zoneWidth,
        startedAt: performance.now(),
        durationMs: 1350,
      });
    }
  };

  const handleSkillCheckComplete = useCallback(
    (isPerfect: boolean) => {
      setActiveSkillCheck(null);
      if (isPerfect) {
        cafeAudio.playSkillPerfect();
        setTrayPerfectCount((c) => c + 1);
        setTraySparkles(true);
        window.setTimeout(() => setTraySparkles(false), 1100);
        addPopup('Perfect Prep!', 'perfect', 24, 62, `+${PERFECT_PREP_BONUS} Tip`);
      }
    },
    [addPopup]
  );

  // Serve assembled drink/bingsu to matching customer
  const handleServeOrder = () => {
    if (gameState !== 'PLAYING' || activeSkillCheck) return;
    if (traySteps.length === 0) {
      showNotice('Assemble an order on the tray first.');
      return;
    }
    if (!matchedCustomer) {
      cafeAudio.playTrash();
      showNotice('No guest ordered this mix — check the Barista Guide or use Trash.');
      return;
    }

    const recipe = RECIPES[matchedCustomer.recipeId];
    const hasEspressoUpgrade = progress.ownedUpgrades.includes('espresso_machine');
    const hasIceShaverUpgrade = progress.ownedUpgrades.includes('ice_shaver');

    const nextCombo = combo + 1;
    const comboBonus = Math.min(75, (nextCombo - 1) * 15);
    const espressoBonus = hasEspressoUpgrade ? Math.round(recipe.price * 0.2) : 0;
    const bingsuBonus = hasIceShaverUpgrade && recipe.steps[0] === 'glass_bowl' ? 30 : 0;
    const prepBonus = trayPerfectCount * PERFECT_PREP_BONUS;
    const patienceRatio = matchedCustomer.patience / matchedCustomer.maxPatience;
    const speedTip = patienceRatio > 0.6 ? 20 : 0;

    const totalTips = comboBonus + espressoBonus + bingsuBonus + prepBonus + speedTip;
    const totalEarned = recipe.price + totalTips;

    cafeAudio.playServeSuccess(nextCombo);

    setProgress((prev) => ({
      ...prev,
      coins: prev.coins + totalEarned,
      totalOrdersServed: prev.totalOrdersServed + 1,
    }));
    setDayRevenue((r) => r + totalEarned);
    setDayTips((t) => t + totalTips);
    setDayOrdersServed((n) => n + 1);
    setDayPerfectPreps((p) => p + trayPerfectCount);
    setCombo(nextCombo);
    setMaxCombo((m) => Math.max(m, nextCombo));

    const slotX = 22 + matchedCustomer.slotIndex * 28;
    addPopup(
      `+${totalEarned} Coins!`,
      trayPerfectCount > 0 ? 'perfect' : 'success',
      slotX,
      36,
      nextCombo > 1 ? `${nextCombo}x Combo` : recipe.name
    );

    const servedId = matchedCustomer.instanceId;
    setCustomers((prev) =>
      prev.map((c) => (c.instanceId === servedId ? { ...c, status: 'happy' } : c))
    );

    window.setTimeout(() => {
      setCustomers((prev) => prev.filter((c) => c.instanceId !== servedId));
    }, 850);

    setTraySteps([]);
    setTrayPerfectCount(0);
    setSelectedCustomerId(null);
  };

  const handleTrashTray = () => {
    if (traySteps.length === 0 || activeSkillCheck) return;
    cafeAudio.playTrash();
    setTraySteps([]);
    setTrayPerfectCount(0);
    setCombo(0);
    setProgress((prev) => ({
      ...prev,
      coins: Math.max(0, prev.coins - TRASH_PENALTY_COINS),
    }));
    addPopup(`-${TRASH_PENALTY_COINS} Coins`, 'penalty', 20, 68, 'Tray Cleared');
  };

  // Shop Purchases
  const handleBuyRecipe = (id: RecipeId) => {
    const recipe = RECIPES[id];
    if (progress.unlockedRecipes.includes(id) || progress.coins < recipe.unlockCost) return;
    cafeAudio.playSkillPerfect();
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins - recipe.unlockCost,
      unlockedRecipes: [...prev.unlockedRecipes, id],
    }));
  };

  const handleBuyUpgrade = (id: UpgradeId) => {
    const upg = UPGRADES.find((u) => u.id === id);
    if (!upg || progress.ownedUpgrades.includes(id) || progress.coins < upg.cost) return;
    cafeAudio.playSkillPerfect();
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins - upg.cost,
      ownedUpgrades: [...prev.ownedUpgrades, id],
    }));
  };

  const handleBuyDecor = (id: DecorId) => {
    const item = DECOR_ITEMS.find((d) => d.id === id);
    if (!item || progress.ownedDecor.includes(id) || progress.coins < item.cost) return;
    cafeAudio.playSkillPerfect();
    setProgress((prev) => ({
      ...prev,
      coins: prev.coins - item.cost,
      ownedDecor: [...prev.ownedDecor, id],
    }));
  };

  const handleStartNextDay = () => {
    const nextDay = progress.day + 1;
    setProgress((prev) => ({ ...prev, day: nextDay }));
    // Start next day immediately with updated day count
    cafeAudio.playClick();
    dayEndedRef.current = false;
    setTimeLeft(DAY_DURATION_SECONDS);
    setTraySteps([]);
    setTrayPerfectCount(0);
    setActiveSkillCheck(null);
    setDayRevenue(0);
    setDayTips(0);
    setDayOrdersServed(0);
    setDayPerfectPreps(0);
    setDayMissed(0);
    setCombo(0);
    setMaxCombo(0);
    setDaySummary(null);
    setIsShopOpen(false);
    setHelperNotice(null);

    const unlocked = progress.unlockedRecipes;
    const recipeId = unlocked[Math.floor(Math.random() * unlocked.length)];
    const appearance = CUSTOMER_POOL[Math.floor(Math.random() * CUSTOMER_POOL.length)];
    const basePatience = Math.max(22, 34 - (nextDay - 1) * 1.4 + RECIPES[recipeId].steps.length * 2.5);
    const first: CustomerOrder = {
      instanceId: `cust-${Date.now()}-start`,
      slotIndex: 0,
      recipeId,
      appearance,
      patience: basePatience,
      maxPatience: basePatience,
      status: 'waiting',
      arrivedAt: Date.now(),
    };
    setCustomers([first]);
    setSelectedCustomerId(first.instanceId);
    lastSpawnAtRef.current = performance.now();
    setGameState('PLAYING');
  };

  const handleToggleMusic = () => {
    setProgress((prev) => ({ ...prev, musicEnabled: !prev.musicEnabled }));
  };

  const handleResetProgress = () => {
    localStorage.removeItem(STORAGE_KEY);
    setProgress(DEFAULT_PROGRESS);
    cafeAudio.playClick();
  };

  const dailyGoal = getDayGoal(progress.day);
  const goalPct = Math.min(100, Math.round((dayRevenue / dailyGoal) * 100));

  const baseIngredients = INGREDIENT_LIST.filter((i) => i.category === 'base');
  const liquidIngredients = INGREDIENT_LIST.filter((i) => i.category === 'liquid');
  const toppingIngredients = INGREDIENT_LIST.filter((i) => i.category === 'topping');

  return (
    <div className="min-h-screen bg-[#FFF8F0] text-[#4A3525]">
      {gameState === 'TITLE_MENU' ? (
        <TitleScreen
          day={progress.day}
          coins={progress.coins}
          totalOrdersServed={progress.totalOrdersServed}
          ownedDecor={progress.ownedDecor}
          musicEnabled={progress.musicEnabled}
          onToggleMusic={handleToggleMusic}
          onStartDay={startDayShift}
          onOpenShop={() => setIsShopOpen(true)}
          onResetProgress={handleResetProgress}
        />
      ) : (
        <div className="mx-auto flex min-h-screen max-w-[1380px] flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4">
          {/* === TOP HUD BAR === */}
          <header className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 border-[#4A3525] bg-[#FFFDF9] px-4 py-3 shadow-sm sm:px-6">
            <div className="flex items-center gap-6">
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="cursor-pointer font-display text-xl font-bold tracking-tight text-[#4A3525] whitespace-nowrap shrink-0 hover:opacity-80"
              >
                Bingsu &amp; Brew
              </button>

              <div className="hidden items-center gap-3 text-sm font-semibold text-[#6B503D] md:flex">
                <span className="tabular-nums text-[#4A3525]">Day {progress.day}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#4A3525]">{formatClock(timeLeft)} left</span>
                <span aria-hidden="true">·</span>
                <div className="flex items-center gap-2">
                  <span className="tabular-nums text-xs">
                    Goal: {dayRevenue.toLocaleString()} / {dailyGoal.toLocaleString()}
                  </span>
                  <div className="h-2.5 w-24 overflow-hidden rounded-full border border-[#4A3525]/30 bg-[#F3E4D2]">
                    <div
                      className="h-full bg-[#A8C686] transition-all duration-300"
                      style={{ width: `${goalPct}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Right Metrics & Controls */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
              <div className="flex items-center gap-3 pr-2 text-sm font-bold">
                <span className="flex items-center gap-1.5 tabular-nums text-[#4A3525]">
                  <Coins className="h-4 w-4 text-[#C98A3C]" />
                  {progress.coins.toLocaleString()}
                </span>
                {combo > 1 && (
                  <span className="flex items-center gap-1 tabular-nums text-[#B85772]">
                    <Flame className="h-4 w-4" />
                    {combo}x
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  cafeAudio.playClick();
                  setIsGuideOpen(true);
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#4A3525] bg-[#FFF8F0] px-3.5 py-2 text-xs font-bold text-[#4A3525] whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] hover:bg-[#F3E4D2] active:scale-[0.98]"
              >
                <BookOpen className="h-4 w-4 text-[#D49A6A]" />
                <span>Barista Guide</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  cafeAudio.playClick();
                  setIsShopOpen(true);
                }}
                className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#4A3525] bg-[#FFB7C5]/45 px-3.5 py-2 text-xs font-bold text-[#4A3525] whitespace-nowrap transition-transform duration-150 hover:scale-[1.02] hover:bg-[#FFB7C5]/70 active:scale-[0.98]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Shop</span>
              </button>

              <button
                type="button"
                onClick={handleToggleMusic}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#4A3525]/30 bg-[#FFF8F0] text-[#4A3525] hover:bg-[#F3E4D2]"
                aria-label={progress.musicEnabled ? 'Mute Lo-Fi Music' : 'Play Lo-Fi Music'}
                title={progress.musicEnabled ? 'Mute Lo-Fi Music' : 'Play Lo-Fi Music'}
              >
                {progress.musicEnabled ? (
                  <Volume2 className="h-4 w-4" />
                ) : (
                  <VolumeX className="h-4 w-4" />
                )}
              </button>

              <button
                type="button"
                onClick={() =>
                  setGameState((s) => (s === 'PLAYING' ? 'PAUSED' : s === 'PAUSED' ? 'PLAYING' : s))
                }
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#4A3525]/30 bg-[#FFF8F0] text-[#4A3525] hover:bg-[#F3E4D2]"
                aria-label={gameState === 'PAUSED' ? 'Resume Shift' : 'Pause Shift'}
                title={gameState === 'PAUSED' ? 'Resume Shift' : 'Pause Shift'}
              >
                {gameState === 'PAUSED' ? (
                  <Play className="h-4 w-4 fill-current" />
                ) : (
                  <Pause className="h-4 w-4" />
                )}
              </button>
            </div>
          </header>

          {/* Compact mobile day progress bar */}
          <div className="flex items-center justify-between rounded-xl border border-[#4A3525]/15 bg-[#FFFDF9] px-4 py-2 text-xs font-semibold md:hidden">
            <span className="tabular-nums">
              Day {progress.day} · {formatClock(timeLeft)}
            </span>
            <span className="tabular-nums">
              Goal: {dayRevenue.toLocaleString()} / {dailyGoal.toLocaleString()}
            </span>
          </div>

          {/* === MAIN CAFE FLOOR & CUSTOMER COUNTER === */}
          <section
            aria-label="Cafe Counter"
            className="relative flex min-h-[285px] flex-col justify-end overflow-hidden rounded-3xl border-2 border-[#4A3525] bg-[#FAF0E2] px-4 pt-12 pb-0 shadow-sm sm:min-h-[310px] sm:px-8"
          >
            <CafeBackdrop ownedDecor={progress.ownedDecor} />

            {/* Floating Score / Tip Popups */}
            {popups.map((popup) => (
              <div
                key={popup.id}
                className="animate-popup pointer-events-none absolute z-30 -translate-x-1/2 text-center"
                style={{ left: `${popup.xPercent}%`, top: `${popup.yPercent}%` }}
              >
                <div
                  className={`rounded-xl border border-[#4A3525] px-3 py-1 font-display text-sm font-bold shadow-md ${
                    popup.tone === 'perfect'
                      ? 'bg-[#C8B6FF] text-[#352459]'
                      : popup.tone === 'penalty'
                        ? 'bg-[#FFB7C5] text-[#6E1F32]'
                        : 'bg-[#A8C686] text-[#283818]'
                  }`}
                >
                  {popup.text}
                </div>
                {popup.subtext && (
                  <div className="mt-0.5 text-[11px] font-bold text-[#4A3525]">{popup.subtext}</div>
                )}
              </div>
            ))}

            {/* Customer Slots */}
            <div className="relative z-10 grid grid-cols-3 items-end gap-3 sm:gap-6">
              {[0, 1, 2].map((slotIdx) => {
                const customer = customers.find((c) => c.slotIndex === slotIdx);
                if (!customer) {
                  return (
                    <div
                      key={slotIdx}
                      className="flex h-[220px] items-end justify-center pb-4 text-xs font-medium text-[#8C6D56]/60"
                    >
                      <span className="hidden sm:inline">Waiting for next guest...</span>
                    </div>
                  );
                }

                const recipe = RECIPES[customer.recipeId];
                const patienceRatio = Math.max(0, customer.patience / customer.maxPatience);
                const isSelected = selectedCustomerId === customer.instanceId;
                const isMatchingTray = matchedCustomer?.instanceId === customer.instanceId;
                const patienceState =
                  patienceRatio > 0.55 ? 'Happy' : patienceRatio > 0.28 ? 'Waiting' : 'Hurry!';

                return (
                  <div
                    key={customer.instanceId}
                    onClick={() => setSelectedCustomerId(customer.instanceId)}
                    className="flex cursor-pointer flex-col items-center"
                  >
                    {/* Speech Bubble Order Card */}
                    <div
                      className={`mb-2 w-full max-w-[235px] rounded-2xl border-2 bg-[#FFFDF9] p-2.5 shadow-md transition-transform duration-150 ${
                        isMatchingTray
                          ? 'scale-[1.03] border-[#5D8A38] ring-2 ring-[#A8C686]'
                          : isSelected
                            ? 'border-[#4A3525] ring-2 ring-[#D49A6A]/40'
                            : 'border-[#4A3525]/80 hover:-translate-y-0.5'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#4A3525]/10 bg-[#FFF8F0]">
                          <DrinkArt steps={recipe.steps} size={46} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="truncate font-display text-xs font-bold text-[#4A3525] sm:text-sm">
                            {recipe.name}
                          </div>
                          <div className="truncate text-[11px] font-medium text-[#7A5D47]">
                            {customer.appearance.name} · {recipe.price} Coins
                          </div>
                        </div>
                      </div>

                      {/* Mini Recipe Step Hints */}
                      <div className="mt-2 flex flex-wrap items-center gap-1 border-t border-[#4A3525]/10 pt-1.5">
                        {recipe.steps.map((stepId, idx) => (
                          <div
                            key={`${customer.instanceId}-step-${idx}`}
                            className="flex items-center rounded-md bg-[#FFF8F0] p-0.5"
                            title={INGREDIENTS[stepId].name}
                          >
                            <IngredientThumb id={stepId} size={18} />
                          </div>
                        ))}
                      </div>

                      {/* Patience Bar with Non-Hue-Only Text Label */}
                      <div className="mt-2 flex items-center gap-1.5">
                        <Heart
                          className={`h-3.5 w-3.5 shrink-0 ${
                            patienceRatio > 0.35
                              ? 'fill-[#FFB7C5] text-[#4A3525]'
                              : 'fill-[#E0536B] text-[#4A3525]'
                          }`}
                        />
                        <div className="h-2 flex-1 overflow-hidden rounded-full border border-[#4A3525]/25 bg-[#F3E4D2]">
                          <div
                            className={`h-full transition-all duration-150 ${
                              patienceRatio > 0.55
                                ? 'bg-[#A8C686]'
                                : patienceRatio > 0.28
                                  ? 'bg-[#D49A6A]'
                                  : 'bg-[#E56B7E]'
                            }`}
                            style={{ width: `${Math.round(patienceRatio * 100)}%` }}
                          />
                        </div>
                        <span className="text-[10px] font-bold text-[#6B503D] whitespace-nowrap">
                          {customer.status === 'happy' ? 'Loved it!' : patienceState}
                        </span>
                      </div>
                    </div>

                    {/* Customer Illustration */}
                    <div className="-mb-1">
                      <CustomerArt
                        appearance={customer.appearance}
                        patienceRatio={patienceRatio}
                        status={customer.status}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Warm Wooden Countertop Divider */}
            <div className="relative z-20 -mx-4 h-5 border-t-2 border-[#4A3525] bg-[#C99463] sm:-mx-8" />
          </section>

          {/* === BOTTOM CRAFTING WORKSPACE === */}
          <section
            aria-label="Drink and Dessert Crafting Station"
            className="grid flex-1 gap-4 lg:grid-cols-[340px_1fr]"
          >
            {/* Left: Wooden Prep Tray */}
            <div className="flex flex-col justify-between rounded-3xl border-2 border-[#4A3525] bg-[#FFFDF9] p-4 shadow-sm">
              <div>
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-bold text-[#4A3525]">
                    Wooden Prep Tray
                  </h2>
                  {trayPerfectCount > 0 && (
                    <span className="tabular-nums text-xs font-bold text-[#5D7B3E]">
                      +{trayPerfectCount * PERFECT_PREP_BONUS} Prep Tip
                    </span>
                  )}
                </div>

                {/* Tray Plate */}
                <div className="mt-3 flex flex-col items-center justify-center rounded-2xl border-2 border-[#4A3525]/25 bg-gradient-to-b from-[#F5E6D3] to-[#E6CCB0] py-4 shadow-inner">
                  <DrinkArt
                    steps={traySteps}
                    size={144}
                    showSparkles={traySparkles || Boolean(matchedCustomer)}
                  />
                </div>

                {/* Current Assembled Sequence */}
                <div className="mt-3 min-h-[34px]">
                  {traySteps.length === 0 ? (
                    <p className="text-center text-xs text-[#7A5D47]">
                      Select a cup or bowl on the right to begin crafting.
                    </p>
                  ) : (
                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                      {traySteps.map((stepId, idx) => (
                        <span
                          key={`${stepId}-${idx}`}
                          className="inline-flex items-center gap-1 rounded-lg border border-[#4A3525]/15 bg-[#FFF8F0] px-2 py-1 text-[11px] font-semibold text-[#4A3525]"
                        >
                          <span className="text-[#9C623B]">{idx + 1}.</span>
                          {INGREDIENTS[stepId].name}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {helperNotice && (
                  <div className="mt-2 rounded-xl border border-[#D49A6A] bg-[#FFF8F0] px-3 py-2 text-center text-xs font-semibold text-[#7A4B27]">
                    {helperNotice}
                  </div>
                )}
              </div>

              {/* Serve & Trash Actions */}
              <div className="mt-4 flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={traySteps.length === 0 || Boolean(activeSkillCheck)}
                  onClick={handleTrashTray}
                  className={`flex items-center justify-center gap-1.5 rounded-2xl border-2 px-3.5 py-3 text-xs font-bold whitespace-nowrap transition-transform duration-150 ${
                    traySteps.length === 0 || activeSkillCheck
                      ? 'cursor-not-allowed border-[#4A3525]/20 bg-[#F2E9DE] text-[#9B8574]'
                      : 'cursor-pointer border-[#4A3525] bg-[#FFF8F0] text-[#8E3245] hover:bg-[#FFE4E9] active:scale-[0.97]'
                  }`}
                  title={`Clear tray (-${TRASH_PENALTY_COINS} Coins)`}
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Trash (-20)</span>
                </button>

                <button
                  type="button"
                  disabled={traySteps.length === 0 || Boolean(activeSkillCheck)}
                  onClick={handleServeOrder}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-2xl border-2 px-4 py-3 font-display text-base font-bold whitespace-nowrap transition-transform duration-150 ${
                    matchedCustomer
                      ? 'cursor-pointer border-[#4A3525] bg-[#A8C686] text-[#283818] shadow-sm hover:scale-[1.02] active:scale-[0.98]'
                      : traySteps.length === 0
                        ? 'cursor-not-allowed border-[#4A3525]/20 bg-[#EFE5D8] text-[#9B8574]'
                        : 'cursor-pointer border-[#4A3525] bg-[#D49A6A]/35 text-[#4A3525] hover:bg-[#D49A6A]/55'
                  }`}
                >
                  {matchedCustomer && <Check className="h-4 w-4" />}
                  <span className="truncate">
                    {matchedCustomer
                      ? `Serve ${RECIPES[matchedCustomer.recipeId].name}`
                      : 'Serve Order'}
                  </span>
                </button>
              </div>
            </div>

            {/* Right: 3-Zone Ingredient Station */}
            <div className="flex flex-col justify-between gap-3 rounded-3xl border-2 border-[#4A3525] bg-[#FFFDF9] p-4 shadow-sm">
              {/* Zone 1: Cups & Bowls */}
              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <h3 className="font-display text-sm font-bold text-[#4A3525]">
                    01. Cups &amp; Dessert Bowls
                  </h3>
                  <span className="text-[11px] font-medium text-[#7A5D47]">
                    Start every order with a base
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5">
                  {baseIngredients.map((ing) => (
                    <button
                      key={ing.id}
                      type="button"
                      disabled={Boolean(activeSkillCheck)}
                      onClick={() => handleAddIngredient(ing.id)}
                      className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-[#4A3525]/25 bg-[#FFF8F0] px-3 py-2.5 text-left transition-transform duration-150 hover:scale-[1.02] hover:border-[#4A3525] hover:bg-[#FAF0E2] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <IngredientThumb id={ing.id} size={34} />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#4A3525] sm:text-sm">
                          {ing.name}
                        </div>
                        <div className="text-[11px] text-[#7A5D47]">{ing.koreanLabel}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Zone 2: Milks & Liquids */}
              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <h3 className="font-display text-sm font-bold text-[#4A3525]">
                    02. Milks, Espresso &amp; Shaved Ice
                  </h3>
                  <span className="text-[11px] font-medium text-[#7A5D47]">
                    Matcha &amp; Shaved Ice include a bonus timing check
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {liquidIngredients.map((ing) => (
                    <button
                      key={ing.id}
                      type="button"
                      disabled={Boolean(activeSkillCheck)}
                      onClick={() => handleAddIngredient(ing.id)}
                      className="flex cursor-pointer items-center gap-2.5 rounded-2xl border border-[#4A3525]/25 bg-[#FFF8F0] px-3 py-2 text-left transition-transform duration-150 hover:scale-[1.02] hover:border-[#4A3525] hover:bg-[#FAF0E2] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <IngredientThumb id={ing.id} size={32} />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#4A3525]">
                          {ing.name}
                        </div>
                        <div className="text-[11px] text-[#7A5D47]">
                          {ing.koreanLabel}
                          {ing.skillCheck ? ' · Prep' : ''}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Zone 3: Toppings & Syrups */}
              <div>
                <div className="mb-2 flex items-baseline justify-between">
                  <h3 className="font-display text-sm font-bold text-[#4A3525]">
                    03. Toppings, Ice &amp; Garnishes
                  </h3>
                  <span className="text-[11px] font-medium text-[#7A5D47]">
                    Dalgona Foam includes a frothing check
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {toppingIngredients.map((ing) => (
                    <button
                      key={ing.id}
                      type="button"
                      disabled={Boolean(activeSkillCheck)}
                      onClick={() => handleAddIngredient(ing.id)}
                      className="flex cursor-pointer items-center gap-2 rounded-2xl border border-[#4A3525]/25 bg-[#FFF8F0] px-2.5 py-2 text-left transition-transform duration-150 hover:scale-[1.02] hover:border-[#4A3525] hover:bg-[#FAF0E2] active:scale-[0.97] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      <IngredientThumb id={ing.id} size={30} />
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold text-[#4A3525]">
                          {ing.name}
                        </div>
                        <div className="text-[10px] text-[#7A5D47]">{ing.koreanLabel}</div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* === PAUSE OVERLAY === */}
      {gameState === 'PAUSED' && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center bg-[#4A3525]/35 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-label="Game Paused"
        >
          <div className="w-full max-w-sm rounded-3xl border-2 border-[#4A3525] bg-[#FFFDF9] p-6 text-center shadow-2xl">
            <h2 className="font-display text-2xl font-bold text-[#4A3525]">Cafe Paused</h2>
            <p className="mt-1 text-sm text-[#6B503D]">
              Take a breather—your customers will wait right here.
            </p>
            <div className="mt-5 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() => setGameState('PLAYING')}
                className="cursor-pointer rounded-2xl border-2 border-[#4A3525] bg-[#A8C686] py-3 font-display text-base font-bold text-[#283818]"
              >
                Resume Shift
              </button>
              <button
                type="button"
                onClick={() => setGameState('TITLE_MENU')}
                className="cursor-pointer rounded-2xl border border-[#4A3525]/30 bg-[#FFF8F0] py-2.5 text-sm font-semibold text-[#4A3525] hover:bg-[#F3E4D2]"
              >
                Return to Title
              </button>
            </div>
          </div>
        </div>
      )}

      {/* === SKILL CHECK BAR === */}
      {activeSkillCheck && (
        <SkillCheckBar
          skillCheck={activeSkillCheck}
          onComplete={handleSkillCheckComplete}
        />
      )}

      {/* === BARISTA GUIDE DRAWER === */}
      <RecipeBookDrawer
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        unlockedRecipes={progress.unlockedRecipes}
      />

      {/* === CAFE SHOP MODAL === */}
      <ShopModal
        isOpen={isShopOpen}
        onClose={() => setIsShopOpen(false)}
        coins={progress.coins}
        unlockedRecipes={progress.unlockedRecipes}
        ownedUpgrades={progress.ownedUpgrades}
        ownedDecor={progress.ownedDecor}
        onBuyRecipe={handleBuyRecipe}
        onBuyUpgrade={handleBuyUpgrade}
        onBuyDecor={handleBuyDecor}
      />

      {/* === END-OF-DAY SUMMARY MODAL === */}
      {gameState === 'ROUND_SUMMARY' && daySummary && (
        <DaySummaryModal
          summary={daySummary}
          onOpenShop={() => setIsShopOpen(true)}
          onStartNextDay={handleStartNextDay}
        />
      )}
    </div>
  );
}
