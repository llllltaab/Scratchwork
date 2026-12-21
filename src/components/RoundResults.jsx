import { useState } from "react";
import { Link } from "react-router";

import { getBestScore } from "../utils/history.js";

// The "Time's up!" screen, shared by both games.
export default function RoundResults({ mode, duration, score, skipped, onPlayAgain, onChangeSettings }) {
    // Read the best score from BEFORE this round. This runs when the results screen first appears,
    // and the game saves the round right after that (in its useEffect), so this is still the old best.
    // Keeping it in state means it doesn't change afterwards.
    const [previousBest] = useState(() => getBestScore(mode, duration));

    const isNewRecord = score > previousBest;

    return (
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 pb-12 pt-28 lg:py-12">
            <div className="rounded-md border-2 border-slate-800 bg-white p-10 text-center shadow-[5px_5px_0_0_#1e293b]">
                <h1 className="font-hand text-5xl font-bold text-slate-800">Time's up!</h1>
                <p className="mt-4 text-slate-500">Your score</p>
                <p className="text-6xl font-bold text-slate-900">{score}</p>
                <p className="mt-2 text-slate-500">Skipped: {skipped}</p>

                {isNewRecord ? (
                    <p className="mt-4 font-hand text-3xl font-bold text-blue-600">New record!</p>
                ) : (
                    <p className="mt-4 text-sm font-semibold text-slate-600">
                        Your best ({duration} seconds): {previousBest}
                    </p>
                )}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <button
                        type="button"
                        onClick={onPlayAgain}
                        className="flex-1 cursor-pointer rounded-md border-2 border-slate-800 bg-slate-800 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
                    >
                        Play again
                    </button>
                    <button
                        type="button"
                        onClick={onChangeSettings}
                        className="flex-1 cursor-pointer rounded-md border-2 border-slate-800 bg-white py-3 font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                    >
                        Change settings
                    </button>
                </div>

                <Link to="/history" className="mt-6 inline-block text-sm font-semibold text-slate-500 transition-colors hover:text-slate-800">
                    See your history →
                </Link>
            </div>
        </main>
    );
}
