// Round history, saved in the browser with localStorage.
// It stays after a refresh or closing the browser, but it's per device/browser
// and disappears if the user clears their browsing data.

const STORAGE_KEY = "scratchwork-history";
const MAX_ROUNDS = 100; // only keep the newest 100 rounds, so it never grows forever

// All saved rounds, newest first. Returns [] if nothing is saved yet.
export function loadHistory() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === null) return [];
        return JSON.parse(saved);
    } catch {
        // localStorage can be blocked (some private modes) or the saved text can be broken
        return [];
    }
}

// Adds one finished round to the front of the list.
// A round looks like: { mode: "Arithmetic", duration: 120, score: 31, skipped: 2, date: "2026-12-20T..." }
export function saveRound(round) {
    const history = loadHistory();
    history.unshift(round);

    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, MAX_ROUNDS)));
    } catch {
        // if saving fails, the game still works - the round just isn't remembered
    }
}

// Highest score for one mode + duration, e.g. "Arithmetic, 120 seconds".
// Different durations aren't compared, since a 600-second round would always win.
export function getBestScore(mode, duration) {
    let best = 0;

    loadHistory().forEach((round) => {
        if (round.mode === mode && round.duration === duration && round.score > best) {
            best = round.score;
        }
    });

    return best;
}
