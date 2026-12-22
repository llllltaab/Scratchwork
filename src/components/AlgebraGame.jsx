import { useState, useEffect, useRef } from "react";

import RoundResults from "./RoundResults.jsx";
import { saveRound } from "../utils/history.js";

import SlopeGraph from "./SlopeGraph.jsx";
import { generateProblem, isCorrect, formatFraction } from "../utils/algebraProblems.js";

export default function AlgebraGame({ settings, onChangeSettings }) {
    const duration = Number(settings.duration);

    // Passing a function to useState means the first problem is only made once, not on every render.
    const [problem, setProblem] = useState(() => generateProblem(settings));
    // Two boxes is the most any question needs (x and y for systems). Other questions only use the first one.
    const [answers, setAnswers] = useState(["", ""]);
    const [score, setScore] = useState(0);
    const [skipped, setSkipped] = useState(0);
    const [timeLeft, setTimeLeft] = useState(duration);
    const [skipMessage, setSkipMessage] = useState("");
    // Points at the first answer box, so we can put the cursor back in it for every new problem.
    // (We used to rebuild the boxes for each problem instead, but on phones that closes the
    // keyboard and jumps the page to the top.)
    const firstInputRef = useRef(null);

    // Same countdown as Arithmetic.
    useEffect(() => {
        if (timeLeft === 0) return;

        const timeoutId = setTimeout(() => {
            setTimeLeft(timeLeft - 1);
        }, 1000);

        return () => {
            clearTimeout(timeoutId);
        };
    }, [timeLeft]);

    // When the timer hits 0, save the round to the history.
    // This only does something at 0, and timeLeft only reaches 0 once per round.
    useEffect(() => {
        if (timeLeft !== 0) return;

        saveRound({
            mode: "Algebra I",
            duration: duration,
            score: score,
            skipped: skipped,
            date: new Date().toISOString(),
        });
    }, [timeLeft, duration, score, skipped]);

    const goToNextProblem = () => {
        setProblem(generateProblem(settings));
        setAnswers(["", ""]);

        // Back to the first box (matters for systems, where you might have been typing in the y box).
        // The box stays on screen, so the phone keyboard stays open too.
        if (firstInputRef.current) {
            firstInputRef.current.focus();
        }
    };

    // As soon as every box for this problem is right, count it and move on.
    const handleAnswerChange = (index, value) => {
        const newAnswers = [...answers];
        newAnswers[index] = value;

        const allCorrect = problem.answers.every((correctAnswer, i) => {
            return isCorrect(newAnswers[i], correctAnswer);
        });

        if (allCorrect) {
            setScore(score + 1);
            setSkipMessage("");
            goToNextProblem();
        } else {
            setAnswers(newAnswers);
        }
    };

    // Skipping shows what the answer was, so it's still a chance to learn.
    const skipProblem = () => {
        const shownAnswers = problem.labels.map((label, i) => {
            return `${label} = ${formatFraction(problem.answers[i])}`;
        });

        setSkipped(skipped + 1);
        setSkipMessage(`Skipped. The answer was ${shownAnswers.join(", ")}`);
        goToNextProblem();
    };

    const playAgain = () => {
        setScore(0);
        setSkipped(0);
        setSkipMessage("");
        setTimeLeft(duration);
        goToNextProblem();
    };

    if (timeLeft === 0) {
        return (
            <RoundResults
                mode="Algebra I"
                duration={duration}
                score={score}
                skipped={skipped}
                onPlayAgain={playAgain}
                onChangeSettings={onChangeSettings}
            />
        );
    }

    return (
        // On phones the card sits near the top (justify-start) instead of the middle, so the question
        // and the answer box stay visible above the keyboard. Bigger screens keep it centered.
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-start px-6 pb-12 pt-20 sm:justify-center sm:pt-28 lg:py-12">
            <div className="mb-4 flex justify-between font-semibold text-slate-600">
                <span>Seconds left: {timeLeft}</span>
                <span>
                    Score: {score} · Skipped: {skipped}
                </span>
            </div>

            <div className="flex flex-col items-center rounded-md border-2 border-slate-800 bg-white px-6 py-8 text-center shadow-[5px_5px_0_0_#1e293b] sm:p-10">
                <p className="font-semibold text-slate-500">{problem.instruction}</p>

                {problem.lines.map((line) => (
                    <p key={line} className="mt-3 text-3xl font-bold text-slate-900 sm:text-4xl">
                        {line}
                    </p>
                ))}

                {problem.graph && (
                    <div className="mt-4">
                        <SlopeGraph x1={problem.graph.x1} y1={problem.graph.y1} x2={problem.graph.x2} y2={problem.graph.y2} />
                    </div>
                )}

                <div className="mt-6 flex flex-wrap justify-center gap-4 sm:mt-8">
                    {problem.labels.map((label, i) => (
                        <label key={label} className="flex items-center gap-x-2 text-2xl font-semibold text-slate-700">
                            {label} =
                            <input
                                type="text"
                                ref={i === 0 ? firstInputRef : null}
                                autoFocus={i === 0}
                                value={answers[i]}
                                onChange={(e) => handleAnswerChange(i, e.target.value)}
                                className="w-28 rounded-md border-2 border-slate-800 px-3 py-2 text-center text-2xl text-slate-900 focus:outline-none"
                            />
                        </label>
                    ))}
                </div>

                {/* onMouseDown + preventDefault: the button doesn't steal focus from the answer box */}
                <button
                    type="button"
                    onClick={skipProblem}
                    onMouseDown={(e) => {
                        e.preventDefault();
                    }}
                    className="mt-6 cursor-pointer rounded-md border-2 border-slate-300 px-6 py-2 text-sm font-semibold text-slate-600 transition-colors hover:border-slate-800 hover:text-slate-900"
                >
                    Skip
                </button>
            </div>

            {/* min-h keeps the space reserved, so the page doesn't jump when the message appears */}
            <p className="mt-4 min-h-6 text-center text-sm text-slate-500">{skipMessage}</p>

            <button
                type="button"
                onClick={onChangeSettings}
                className="mt-2 cursor-pointer self-center text-sm font-semibold text-slate-500 transition-colors hover:text-slate-800"
            >
                End round
            </button>
        </main>
    );
}
