const LANGUAGE_STORAGE_KEY = "snowAvalancheProgressCalculatorLanguage";
const MODE_STORAGE_KEY = "eventCalculatorMode";
const SPEED_ROUND_STORAGE_KEY = "speedStarsCalculatorRound";
const I18N_JSON_PATH = "i18n.json";

let languageMeta = {};
let i18n = {};
let modeI18n = {};
let currentLang = localStorage.getItem(LANGUAGE_STORAGE_KEY) || "zh-Hant";

const spins = (n) => ({ rewardKey: "rewardSpinsN", params: { n } });
const speedies = (n) => ({ rewardKey: "rewardSpeediesN", params: { n } });
const thunder = (n) => ({ rewardKey: "rewardThunderCoinN", params: { n } });

const avalancheRewards = [
    { threshold: 4000, rewardKey: "rewardGoldenHammer", icon: "🔨" },
    { threshold: 12000, rewardKey: "reward400Energy", icon: "🔋" },
    { threshold: 27000, rewardKey: "reward300SnowCoins", icon: "❄️" },
    { threshold: 55000, rewardKey: "rewardThunderCoin1", icon: "⚡" },
    { threshold: 90000, rewardKey: "reward2500Energy", icon: "🔋" },
    { threshold: 135000, rewardKey: "rewardSnowGlobeBox", icon: "🎄" },
    { threshold: 195000, rewardKey: "reward5000Energy", icon: "🔋" },
    { threshold: 275000, rewardKey: "rewardSilverThunderBox", icon: "🎁" },
    { threshold: 375000, rewardKey: "rewardRedCrownChest", icon: "👑" },
    { threshold: 495000, rewardKey: "reward10000Energy", icon: "🔋" },
    { threshold: 635000, rewardKey: "rewardThunderCoin4", icon: "⚡" },
    { threshold: 825000, rewardKey: "reward25000Energy", icon: "🔋" },
    { threshold: 1095000, rewardKey: "reward35000Energy", icon: "🔋" },
    { threshold: 1495000, rewardKey: "rewardRoyalThunderBox", icon: "🏆" },
    { threshold: 2095000, rewardKey: "reward80000Energy", icon: "🔋" }
];

const speedRewards = {
    1: [
        { threshold: 1800, rewardKey: "rewardSeasonalBigGoldenChest", icon: "🧰" },
        { threshold: 6000, ...spins(200), icon: "🔋" },
        { threshold: 14000, ...thunder(1), icon: "⚡" },
        { threshold: 60000, ...speedies(300), icon: "🏁" },
        { threshold: 80000, rewardKey: "rewardPumpkinHalloweenChest", icon: "🎃" },
        { threshold: 115000, rewardKey: "rewardMysteryChest2", icon: "❓" },
        { threshold: 160000, ...spins(2500), icon: "🔋" },
        { threshold: 230000, rewardKey: "rewardCrazyHalloweenChest", icon: "😈" },
        { threshold: 400000, ...spins(5000), icon: "🔋" },
        { threshold: 600000, ...spins(20000), icon: "🔋" }
    ],
    2: [
        { threshold: 10000, rewardKey: "rewardSmallHalloweenChest", icon: "🎃" },
        { threshold: 30000, ...speedies(100), icon: "🏁" },
        { threshold: 60000, ...thunder(1), icon: "⚡" },
        { threshold: 120000, rewardKey: "rewardSmallHalloweenChest", icon: "🎃" },
        { threshold: 190000, ...spins(1500), icon: "🔋" },
        { threshold: 300000, ...spins(2000), icon: "🔋" },
        { threshold: 450000, rewardKey: "rewardBlueChest", icon: "🧊" },
        { threshold: 650000, ...spins(3500), icon: "🔋" },
        { threshold: 1000000, rewardKey: "rewardHalloweenChest", icon: "🎃" },
        { threshold: 1300000, ...spins(10000), icon: "🔋" },
        { threshold: 1700000, ...thunder(4), icon: "🏆" }
    ],
    3: [
        { threshold: 10000, rewardKey: "rewardPinataGuitar", icon: "🎸" },
        { threshold: 30000, ...speedies(150), icon: "🏁" },
        { threshold: 60000, ...thunder(1), icon: "⚡" },
        { threshold: 120000, ...spins(500), icon: "🔋" },
        { threshold: 190000, rewardKey: "rewardPinata", icon: "🪅" },
        { threshold: 300000, rewardKey: "rewardFlameChest", icon: "🔥" },
        { threshold: 450000, ...spins(3000), icon: "🔋" },
        { threshold: 650000, rewardKey: "rewardSpinsChest", icon: "🧰" },
        { threshold: 1000000, ...spins(7000), icon: "🔋" },
        { threshold: 1300000, rewardKey: "rewardRedCrownChest", icon: "👑" },
        { threshold: 1700000, rewardKey: "rewardMediumThunderBox", icon: "🏆" }
    ]
};

const MODES = {
    avalanche: {
        pointPerCoin: 26,
        themeColor: "#3aa8ef",
        rounds: { 1: avalancheRewards },
        storageKey: () => "snowAvalancheProgressCalculatorV3"
    },
    speed: {
        pointPerCoin: 26,
        themeColor: "#ffc21a",
        rounds: speedRewards,
        storageKey: (round) => `speedStarsCalculatorV1:r${round}`
    }
};

let currentMode = MODES[localStorage.getItem(MODE_STORAGE_KEY)] ? localStorage.getItem(MODE_STORAGE_KEY) : "avalanche";
let currentRound = Number(localStorage.getItem(SPEED_ROUND_STORAGE_KEY)) || 1;

const inputIds = ["myScore", "teammateScore", "myCoins", "teammateCoins"];

const $$ = (selector) => document.querySelectorAll(selector);
const byId = (id) => document.getElementById(id);

const getModeConfig = () => MODES[currentMode];
const getRound = () => (currentMode === "speed" ? currentRound : 1);
const getRewards = () => getModeConfig().rounds[getRound()];
const getPointPerCoin = () => getModeConfig().pointPerCoin;

const loadI18nJson = async () => {
    try {
        const response = await fetch(I18N_JSON_PATH, {
            cache: "no-store",
            signal: AbortSignal.timeout(8000)
        });

        if (!response.ok) {
            throw new Error(`Failed to load ${I18N_JSON_PATH}: ${response.status}`);
        }

        const data = await response.json();

        languageMeta = data.languageMeta ?? {};
        i18n = data.i18n ?? {};
        modeI18n = data.modeI18n ?? {};
    } catch (error) {
        console.error("i18n.json load failed:", error);
        languageMeta = {};
        i18n = {};
        modeI18n = {};
    }

    if (!i18n[currentLang]) {
        currentLang = "zh-Hant";
        localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLang);
    }
};

const getLocale = () => languageMeta[currentLang]?.locale ?? "zh-Hant-TW";

const t = (key, params = {}) => {
    const modePacks = modeI18n[currentMode] ?? {};
    let text =
        modePacks[currentLang]?.[key] ??
        i18n[currentLang]?.[key] ??
        modePacks["zh-Hant"]?.[key] ??
        i18n["zh-Hant"]?.[key] ??
        key;

    const mergedParams = {
        year: new Date().getFullYear(),
        rate: getPointPerCoin(),
        ...params
    };

    // {coin} is the event's own token name, so one sentence serves every event
    if (text.includes("{coin}")) mergedParams.coin = t("coinName");

    Object.entries(mergedParams).forEach(([name, value]) => {
        const shown = typeof value === "number" && name !== "year"
            ? value.toLocaleString(getLocale())
            : String(value);
        text = text.replaceAll(`{${name}}`, shown);
    });

    return text;
};

const escapeRegExp = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const applyI18n = () => {
    document.documentElement.lang = currentLang;
    document.title = t("pageTitle");

    const languageShort = byId("languageShort");
    if (languageShort) languageShort.textContent = languageMeta[currentLang]?.short ?? currentLang;

    $$("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
    });

    // Bold selected terms (e.g. "LINE|@CSL") without injecting HTML
    $$("[data-i18n-strong]").forEach((element) => {
        const terms = element.dataset.i18nStrong.split("|");
        const parts = element.textContent.split(new RegExp(`(${terms.map(escapeRegExp).join("|")})`));
        element.replaceChildren(...parts.filter(Boolean).map((part) => {
            if (!terms.includes(part)) return document.createTextNode(part);
            const strong = document.createElement("strong");
            strong.textContent = part;
            return strong;
        }));
    });

    $$("[data-i18n-label]").forEach((element) => {
        element.setAttribute("aria-label", t(element.dataset.i18nLabel));
    });

    $$("[data-round]").forEach((button) => {
        button.textContent = t("roundTab", { n: Number(button.dataset.round) });
    });
};

const getRewardName = (item) => t(item.rewardKey, item.params);

const getNumber = (id) => {
    const value = Number(byId(id)?.value ?? 0);
    return Number.isFinite(value) ? Math.max(0, value) : 0;
};

const formatInt = (value) => Math.ceil(value).toLocaleString(getLocale());

const formatFloor = (value) => Math.floor(value).toLocaleString(getLocale());

const formatDecimal = (value, digits) => Number(value).toLocaleString(getLocale(), {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits
});

const clamp = (value, min, max) => Math.max(min, Math.min(max, value));

const getProgressData = (score) => {
    const rewards = getRewards();
    const pointPerCoin = getPointPerCoin();
    let currentLevel = 0;
    let nextReward = null;

    for (const [index, reward] of rewards.entries()) {
        if (score >= reward.threshold) {
            currentLevel = index + 1;
        } else {
            nextReward = reward;
            break;
        }
    }

    const completed = nextReward === null;
    const previousThreshold = currentLevel > 0 ? rewards[currentLevel - 1].threshold : 0;
    const nextThreshold = completed ? rewards.at(-1).threshold : nextReward.threshold;

    let needScore = 0;
    let actualCoins = 0;
    let stagePercent = 100;

    if (!completed) {
        needScore = Math.max(0, nextThreshold - score);
        actualCoins = Math.ceil(needScore / pointPerCoin);

        const stageTotal = nextThreshold - previousThreshold;
        const stageNow = score - previousThreshold;

        stagePercent = clamp((stageNow / stageTotal) * 100, 0, 100);
    }

    const railPercent = completed
        ? 100
        : clamp(((currentLevel + stagePercent / 100) / rewards.length) * 100, 0, 100);

    return {
        score,
        currentLevel,
        nextReward,
        completed,
        previousThreshold,
        nextThreshold,
        needScore,
        actualCoins,
        stagePercent,
        railPercent
    };
};

const renderRewardRail = (currentScore, forecastScore, currentNextReward, forecastLevel) => {
    const rewardList = byId("rewardList");
    if (!rewardList) return;

    const rewards = getRewards();
    rewardList.closest(".reward-rail")?.style.setProperty("--steps", rewards.length);

    const makePart = (className, text) => {
        const part = document.createElement("div");
        part.className = className;
        part.textContent = text;
        return part;
    };

    const steps = rewards.map((item, index) => {
        const done = currentScore >= item.threshold;
        const forecast = !done && forecastScore >= item.threshold;
        const isNext = currentNextReward === item;
        const isForecastTarget = forecastLevel === index + 1 && forecast;

        const div = document.createElement("div");
        div.className = "reward-step";

        div.classList.toggle("done", done);
        div.classList.toggle("forecast", forecast);
        div.classList.toggle("next", isNext);
        div.classList.toggle("forecast-target", isForecastTarget);

        const dot = makePart("reward-dot", item.icon);
        dot.setAttribute("aria-hidden", "true");

        div.replaceChildren(
            dot,
            makePart("reward-name", getRewardName(item)),
            makePart("reward-threshold", formatFloor(item.threshold))
        );

        return div;
    });

    rewardList.replaceChildren(...steps);
    revealNextReward(steps, currentNextReward ? rewards.indexOf(currentNextReward) : rewards.length - 1);
};

// Phones only fit a few rewards, so bring the next one into view.
// Runs only when the target changes, never fighting the user's own scrolling.
let revealedReward = "";

const revealNextReward = (steps, index) => {
    const target = `${currentMode}-${getRound()}-${index}`;
    if (target === revealedReward) return;
    revealedReward = target;

    const wrap = byId("rewardRailWrap");
    const step = steps[index];
    wrap.scrollLeft = step.offsetLeft - (wrap.clientWidth - step.offsetWidth) / 2;
};

const calculate = () => {
    const myScore = getNumber("myScore");
    const teammateScore = getNumber("teammateScore");
    const myCoins = getNumber("myCoins");
    const teammateCoins = getNumber("teammateCoins");

    const totalScore = myScore + teammateScore;
    const remainingCoins = myCoins + teammateCoins;
    const forecastAddScore = remainingCoins * getPointPerCoin();
    const forecastScore = totalScore + forecastAddScore;

    const currentData = getProgressData(totalScore);
    const forecastData = getProgressData(forecastScore);

    updateResult({
        totalScore,
        remainingCoins,
        forecastAddScore,
        forecastScore,
        currentData,
        forecastData
    });

    updateStrategySuggestion({ remainingCoins, forecastScore, forecastData });

    renderRewardRail(
        totalScore,
        forecastScore,
        currentData.nextReward,
        forecastData.currentLevel
    );

    saveState();
};

// Where a score sits on the rail: dot n is centred at (n - 0.5) / total of the track
const getRailPosition = (data) => {
    if (data.completed) return 100;

    const stage = data.stagePercent / 100;
    const steps = data.currentLevel === 0 ? stage / 2 : data.currentLevel - 0.5 + stage;
    return (steps / getRewards().length) * 100;
};

// Score and coins still missing before the very last reward
const getFinalGap = (score) => {
    const needScore = Math.max(0, getRewards().at(-1).threshold - score);
    return { needScore, needCoins: Math.ceil(needScore / getPointPerCoin()) };
};

const setText = (id, text) => {
    byId(id).textContent = text;
};

// Big figure with its unit in smaller type
const setAmount = (id, text, unitKey) => {
    const unit = document.createElement("small");
    unit.textContent = t(unitKey);
    byId(id).replaceChildren(text, " ", unit);
};

const withScoreUnit = (text) => `${text} ${t("scoreUnit")}`;
const withCoinUnit = (text) => `${text} ${t("coinUnit")}`;

const updateResult = (data) => {
    updateRewardSection(data);
    updateTeamSection(data);
    updateDetailTable(data);
};

const updateRewardSection = ({ currentData: current, forecastData: forecast }) => {
    const currentPosition = getRailPosition(current);
    const forecastPosition = getRailPosition(forecast);

    byId("railFill").style.width = `${currentPosition}%`;
    byId("railForecastFill").style.left = `${currentPosition}%`;
    byId("railForecastFill").style.width = `${Math.max(0, forecastPosition - currentPosition)}%`;

    setText("railCurrentText", `${formatDecimal(current.railPercent, 1)}%`);
    setText("railForecastText", `${formatDecimal(forecast.railPercent, 1)}%`);
    setText("reachedText", t("reachedCount", { n: current.currentLevel, total: getRewards().length }));

    byId("stageFill").value = current.stagePercent;
    setText("stagePercent", `${formatDecimal(current.stagePercent, 1)}%`);
    setText("stageTitle", current.completed
        ? t("allCompletedStage")
        : t("nextStage", { reward: getRewardName(current.nextReward) }));

    byId("stageNeedText").hidden = current.completed;
    setText("stageNeedText", t("stageNeed", {
        score: Math.ceil(current.needScore),
        coins: current.actualCoins
    }));
};

const updateTeamSection = (data) => {
    const gap = getFinalGap(data.forecastScore);

    setText("forecastTotalScoreText", formatFloor(data.forecastScore));
    setText("forecastBreakdownText", `${formatFloor(data.totalScore)} + ${formatFloor(data.forecastAddScore)}`);

    if (data.forecastData.completed) {
        setText("needAllText", t(data.currentData.completed ? "completed" : "canFinishAll"));
    } else {
        setAmount("needAllText", formatInt(gap.needCoins), "coinUnit");
    }

    byId("needAllText").classList.toggle("is-text", data.forecastData.completed);
    setText("needAllSubText", data.currentData.completed ? "" : t("needAllSub"));
};

const updateDetailTable = (data) => {
    const total = getRewards().length;
    const setGap = (id, needScore, needCoins) => {
        if (needScore <= 0) {
            setText(id, t("completed"));
            return;
        }

        const coins = document.createElement("small");
        coins.textContent = withCoinUnit(formatInt(needCoins));
        byId(id).replaceChildren(withScoreUnit(formatInt(needScore)), coins);
    };

    const fillColumn = (progress, ids) => {
        const final = getFinalGap(progress.score);

        setText(ids.total, formatFloor(progress.score));
        setText(ids.level, `${progress.currentLevel} / ${total}`);
        setText(ids.threshold, progress.completed ? t("completed") : formatFloor(progress.nextThreshold));
        setGap(ids.next, progress.needScore, progress.actualCoins);
        setGap(ids.final, final.needScore, final.needCoins);
    };

    fillColumn(data.currentData, {
        total: "currentTotalScoreText",
        level: "currentLevelText",
        threshold: "nextThresholdText",
        next: "currentNeedText",
        final: "currentFinalText"
    });
    fillColumn(data.forecastData, {
        total: "forecastTotalCellText",
        level: "forecastLevelText",
        threshold: "forecastThresholdText",
        next: "forecastNeedText",
        final: "forecastFinalText"
    });

    setText("forecastFormulaText",
        `${t("remainingCoins")} ${formatFloor(data.remainingCoins)} × ${getPointPerCoin()} = `
        + withScoreUnit(`+${formatFloor(data.forecastAddScore)}`));
};

// One plan per event, highest tier first.
// A step without `times` runs until `untilKey` happens; `all` means every spin.
// A tier with minCoins 0 is the fallback when the team is short of every other tier.
const STRATEGIES = {
    avalanche: {
        untilKey: "strategyUntil",
        noteKey: "strategyResetNote",
        tiers: [
            {
                minCoins: 5000,
                nameKey: "strategyHigh",
                steps: [
                    { multiplier: 1, times: 10 },
                    { multiplier: 3, times: 10 },
                    { multiplier: 10, times: 10 },
                    { multiplier: 30, times: 5 },
                    { multiplier: 50 }
                ]
            },
            {
                minCoins: 2000,
                nameKey: "strategyMedium",
                steps: [
                    { multiplier: 1, times: 8 },
                    { multiplier: 3, times: 8 },
                    { multiplier: 10 }
                ]
            }
        ]
    },
    speed: {
        untilKey: "strategyUntilPurple",
        noteKey: "strategyResetPurple",
        coinsPerSpin: 10, // 1× = 10 Speedies, so each step shows its total
        tiers: [
            {
                minCoins: 10000,
                nameKey: "strategySeq1",
                steps: [
                    { multiplier: 1, times: 10 },
                    { multiplier: 3, times: 5 },
                    { multiplier: 10, times: 5 },
                    { multiplier: 30, times: 5 },
                    { multiplier: 50, times: 5 },
                    { multiplier: 100 }
                ]
            },
            {
                minCoins: 5000,
                nameKey: "strategySeq2",
                steps: [
                    { multiplier: 1, times: 7 },
                    { multiplier: 3, times: 7 },
                    { multiplier: 10, times: 7 },
                    { multiplier: 30, times: 7 },
                    { multiplier: 50 }
                ]
            },
            {
                minCoins: 0,
                nameKey: "strategySeq3",
                steps: [{ multiplier: 1, all: true }]
            }
        ]
    }
};

const updateStrategySuggestion = ({ remainingCoins, forecastScore, forecastData }) => {
    const plan = STRATEGIES[currentMode];
    const strategy = plan.tiers.find(({ minCoins }) => remainingCoins >= minCoins);
    // A team below every real threshold is working towards the lowest one
    const isShort = !strategy || strategy.minCoins === 0;
    const minCoins = isShort
        ? plan.tiers.findLast(({ minCoins }) => minCoins > 0).minCoins
        : strategy.minCoins;
    const strategyList = byId("strategyList");

    setText("strategyStatusText", strategy
        ? t(strategy.nameKey, { min: minCoins })
        : t("strategyLow", { min: minCoins }));

    setText("strategyCostText", `≥ ${formatInt(minCoins)}`);
    setText("strategyCostSubText", isShort
        ? t("shortBy", { n: minCoins - remainingCoins })
        : t("teamHas", { n: remainingCoins }));

    setAmount("strategyResultText", formatFloor(forecastScore), "scoreUnit");
    setText("strategyResultSubText", t("reachedCount", {
        n: forecastData.currentLevel,
        total: getRewards().length
    }));

    strategyList.hidden = !strategy;
    byId("strategyNote").hidden = !strategy;
    setText("strategyNote", t(plan.noteKey));

    strategyList.replaceChildren(...(strategy?.steps ?? []).map(({ multiplier, times, all }) => {
        const li = document.createElement("li");
        const rate = document.createElement("b");
        const count = document.createElement("span");

        rate.className = "num";
        rate.textContent = `${multiplier}×`;
        count.textContent = all
            ? t("strategyAllSpins")
            : times ? t("strategyTimes", { times }) : t(plan.untilKey);
        li.append(rate, " ", count);

        if (plan.coinsPerSpin && times) {
            const total = document.createElement("small");
            total.className = "num";
            total.textContent = `= ${formatFloor(times * multiplier * plan.coinsPerSpin)}`;
            li.append(total);
        }

        return li;
    }));
};

/* State: one saved slot per mode (and per round for Speed Stars) */

const getStorageKey = () => getModeConfig().storageKey(getRound());

const saveState = () => {
    const form = byId("scoreForm");
    if (!form) return;

    // Input names match the saved keys: myScore, teammateScore, myCoins, teammateCoins
    const state = Object.fromEntries(new FormData(form));
    localStorage.setItem(getStorageKey(), JSON.stringify(state));
};

const loadState = () => {
    let state = {};

    try {
        state = JSON.parse(localStorage.getItem(getStorageKey()) || "{}") ?? {};
    } catch (error) {
        console.warn(t("loadStorageFailed"), error);
    }

    inputIds.forEach((id) => {
        const input = byId(id);
        if (input) input.value = state[id] ?? 0;
    });
};

const resetAll = () => {
    // Native reset restores each input's default value="0"
    byId("scoreForm")?.reset();

    localStorage.removeItem(getStorageKey());
    calculate();
};

/* Mode & round switching */

const syncHash = () => {
    const hash = currentMode === "speed" ? `#speed-${currentRound}` : "#avalanche";
    if (location.hash !== hash) history.replaceState(null, "", hash);
};

const readHash = () => {
    const match = location.hash.match(/^#(avalanche|speed)(?:-(\d))?$/);
    if (!match) return;

    currentMode = match[1];
    const round = Number(match[2]);
    if (MODES.speed.rounds[round]) currentRound = round;
};

const renderSwitches = () => {
    document.documentElement.dataset.mode = currentMode;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", getModeConfig().themeColor);

    $$('input[name="mode"]').forEach((radio) => {
        radio.checked = radio.value === currentMode;
    });

    const roundSwitch = byId("roundSwitch");
    if (roundSwitch) roundSwitch.hidden = currentMode !== "speed";

    $$('input[name="round"]').forEach((radio) => {
        radio.checked = Number(radio.value) === currentRound;
    });
};

const refreshView = () => {
    renderSwitches();
    loadState();
    applyI18n();
    calculate();
    syncHash();
};

const switchTo = (mode, round = currentRound) => {
    if (mode === currentMode && round === currentRound) return;

    saveState();
    currentMode = mode;
    currentRound = round;

    localStorage.setItem(MODE_STORAGE_KEY, currentMode);
    localStorage.setItem(SPEED_ROUND_STORAGE_KEY, String(currentRound));

    refreshView();
};

// Keep focused fields clear of the sticky title bar (WCAG 2.4.11)
const trackHeroHeight = () => {
    const hero = document.querySelector(".hero");
    if (!hero) return;

    new ResizeObserver(([entry]) => {
        const height = entry.borderBoxSize?.[0]?.blockSize ?? hero.offsetHeight;
        document.documentElement.style.setProperty("--hero-h", `${Math.ceil(height)}px`);
    }).observe(hero);
};

const bindControls = () => {
    const scoreForm = byId("scoreForm");
    scoreForm?.addEventListener("input", calculate);
    scoreForm?.addEventListener("submit", (event) => event.preventDefault());
    // Typing replaces the placeholder 0 instead of appending to it
    scoreForm?.addEventListener("focusin", ({ target }) => {
        if (target.value === "0") target.select();
    });

    // Collapsed on phones to save scrolling; wider screens have room for it
    byId("scoreDetails").open = matchMedia("(min-width: 681px)").matches;

    byId("clearButton")?.addEventListener("click", resetAll);

    // Native radio groups give arrow-key navigation and selection for free
    byId("modeSwitch")?.addEventListener("change", (event) => switchTo(event.target.value));
    byId("roundSwitch")?.addEventListener("change", (event) => switchTo("speed", Number(event.target.value)));

    window.addEventListener("hashchange", () => {
        saveState();
        readHash();
        refreshView();
    });

    const languageSelect = byId("languageSelect");
    if (!languageSelect) return;

    languageSelect.value = currentLang;
    languageSelect.addEventListener("change", () => {
        currentLang = languageSelect.value;
        localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLang);
        applyI18n();
        calculate();
    });
};

/* Splash: CSS plays it; JS only removes it (on end, on tap, or after a safety timeout) */
const initSplash = () => {
    const splash = byId("splash");
    if (!splash) return;

    const remove = () => splash.remove();
    splash.addEventListener("animationend", (event) => {
        if (event.target === splash) remove();
    });
    splash.addEventListener("click", remove);
    setTimeout(remove, 1800);
};

/* 大佬群 logo dialog: logo with team hotspots, plus a tab row */
const TEAMS = [
    { src: "team-cm.webp", alt: "CM大佬群" },
    { src: "team-sof.webp", alt: "SOF大佬群" },
    { src: "team-gangster.webp", alt: "Gangster大佬群" },
    { src: "team-cmb.webp", alt: "CM.B大佬群" }
];
const MARK = { src: "mark.webp", alt: "大佬群" };

const showTeam = (i) => {
    const team = TEAMS[i] ?? MARK;
    const isTeam = team !== MARK;
    const img = byId("mkImg");

    img.src = team.src;
    img.alt = team.alt;
    byId("mkFigure").classList.toggle("is-team", isTeam);
    byId("mkHotspots").hidden = isTeam;
    byId("mkHint").classList.toggle("is-hidden", isTeam);

    $$("#mkTabs [role='tab']").forEach((tab) => {
        tab.setAttribute("aria-selected", String(Number(tab.dataset.team) === (isTeam ? i : -1)));
    });
};

const initMarkDialog = () => {
    const dialog = byId("markDialog");
    if (!dialog) return;

    $$("[data-open-mark]").forEach((button) => {
        button.addEventListener("click", () => dialog.showModal());
    });

    byId("markClose")?.addEventListener("click", () => dialog.close());

    // Clicks on the dialog element itself land on the ::backdrop
    dialog.addEventListener("click", (event) => {
        if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", () => showTeam(-1));

    $$("#mkHotspots [data-team], #mkTabs [data-team]").forEach((button) => {
        button.addEventListener("click", () => showTeam(Number(button.dataset.team)));
    });

    const year = byId("copyrightYear");
    if (year) year.textContent = String(new Date().getFullYear());

    // Warm the cache so switching teams is instant
    TEAMS.forEach(({ src }) => {
        new Image().src = src;
    });
};

const initApp = async () => {
    initMarkDialog();
    await loadI18nJson();

    if (!MODES.speed.rounds[currentRound]) currentRound = 1;
    readHash();

    bindControls();
    trackHeroHeight();
    refreshView();
};

initSplash();
document.addEventListener("DOMContentLoaded", initApp);
