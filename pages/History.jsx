import { Link } from "react-router";

import { loadHistory } from "../src/utils/history.js";

// "Dec 20, 3:45 PM" in the user's own language/time zone
function formatDate(isoDate) {
    return new Date(isoDate).toLocaleString(undefined, {
        month: "short",
        day: "numeric",
        hour: "numeric",
        minute: "2-digit",
    });
}

export default function History() {
    const history = loadHistory();

    return (
        // h-dvh + overflow-hidden: the page is exactly one screen tall and never scrolls itself
        <main className="mx-auto flex h-dvh max-w-2xl flex-col overflow-hidden px-6 pb-12 pt-28 lg:py-12">
            <title>Your History | Scratchwork</title>

            <Link to="/" className="mb-6 self-start font-semibold text-slate-600 transition-colors hover:text-slate-900">
                ← Back to subjects
            </Link>

            {/* min-h-0 lets the card shrink to fit the screen (flex items normally refuse to get
                smaller than their content). Short histories still keep the card small. */}
            <div className="flex min-h-0 flex-col rounded-md border-2 border-slate-800 bg-white p-6 shadow-[5px_5px_0_0_#1e293b] sm:p-8">
                <h1 className="font-hand text-5xl font-bold text-slate-800">Your history</h1>
                <p className="mt-1 text-sm text-slate-500">Saved on this device only.</p>

                {history.length === 0 ? (
                    <p className="mt-8 text-slate-500">No rounds yet. Finish a round and it'll show up here.</p>
                ) : (
                    // Only this part scrolls. The title above it stays put.
                    <div className="mt-6 min-h-0 overflow-y-auto">
                        <table className="w-full text-left text-sm sm:text-base">
                            {/* sticky top-0 keeps the column names visible while the rows scroll under them.
                                The line under them is an inset shadow, because table borders don't stick along. */}
                            <thead>
                                <tr className="text-slate-500">
                                    <th className="sticky top-0 bg-white py-2 pr-2 font-semibold shadow-[inset_0_-2px_0_#1e293b]">Date</th>
                                    <th className="sticky top-0 bg-white py-2 pr-2 font-semibold shadow-[inset_0_-2px_0_#1e293b]">Mode</th>
                                    <th className="sticky top-0 bg-white py-2 pr-2 font-semibold shadow-[inset_0_-2px_0_#1e293b]">Time</th>
                                    <th className="sticky top-0 bg-white py-2 pr-2 font-semibold shadow-[inset_0_-2px_0_#1e293b]">Score</th>
                                    <th className="sticky top-0 bg-white py-2 font-semibold shadow-[inset_0_-2px_0_#1e293b]">Skipped</th>
                                </tr>
                            </thead>
                            <tbody>
                                {history.map((round) => (
                                    <tr key={round.date} className="border-b border-slate-200 text-slate-700">
                                        <td className="py-2 pr-2">{formatDate(round.date)}</td>
                                        <td className="py-2 pr-2">{round.mode}</td>
                                        <td className="py-2 pr-2">{round.duration}s</td>
                                        <td className="py-2 pr-2 font-bold text-slate-900">{round.score}</td>
                                        <td className="py-2">{round.skipped}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </main>
    );
}
