import { useState, useEffect, useRef } from "react";

import RoundResults from "./RoundResults.jsx";
import { saveRound } from "../utils/history.js";

// Random whole number between min and max, both included.
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Makes one problem, like { question: "7 × 8", answer: 56 }.
// Subtraction and division are built backwards from addition and multiplication,
// so subtraction never goes negative and division always comes out even.
function generateProblem(settings) {
    const operations = [];

    if (settings.addition) operations.push("addition");
    if (settings.subtraction) operations.push("subtraction");
    if (settings.multiplication) operations.push("multiplication");
    if (settings.division) operations.push("division");

    const operation = operations[randomNumber(0, operations.length - 1)];

    if (operation === "addition" || operation === "subtraction") {
        const a = randomNumber(Number(settings.addMin1), Number(settings.addMax1));
        const b = randomNumber(Number(settings.addMin2), Number(settings.addMax2));

        if (operation === "addition") {
            return { question: `${a} + ${b}`, answer: a + b };
        } else {
            return { question: `${a + b} − ${a}`, answer: b };
        }
    }

    const a = randomNumber(Number(settings.mulMin1), Number(settings.mulMax1));
    const b = randomNumber(Number(settings.mulMin2), Number(settings.mulMax2));

    if (operation === "multiplication") {
        return { question: `${a} × ${b}`, answer: a * b };
    } else {
        return { question: `${a * b} ÷ ${a}`, answer: b };
    }
}

export default function ArithmeticGame({ settings, onChangeSettings }) {
    const duration = Number(settings.duration);

    // Passing a function to useState means the first problem is only made once, not on every render.
    const [problem, setProblem] = useState(() => generateProblem(settings));
    const [answer, setAnswer] = useState("");
    const [score, setScore] = useState(0);
    const [skipped, setSkipped] = useState(0);
    const [skipMessage, setSkipMessage] = useState("");
    const [timeLeft, setTimeLeft] = useState(duration);
    // Points at the answer box, so Skip can put the cursor back in it (keeps the phone keyboard open).
    const inputRef = useRef(null);

    // Countdown: every time timeLeft changes, wait 1 second and take 1 off.
    // When it reaches 0 we stop, and the results screen below shows up.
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
            mode: "Arithmetic",
            duration: duration,
            score: score,
            skipped: skipped,
            date: new Date().toISOString(),
        });
    }, [timeLeft, duration, score, skipped]);

    // Like Zetamac: no Enter key. As soon as the typed answer is right, go to the next problem.
    const handleAnswerChange = (e) => {
        const typed = e.target.value;

        if (typed.trim() !== "" && Number(typed) === problem.answer) {
            setScore(score + 1);
            setSkipMessage("");
            setProblem(generateProblem(settings));
            setAnswer("");
        } else {
            setAnswer(typed);
        }
    };

    // Same as Algebra I: skipping shows what the answer was, then moves on.
    const skipProblem = () => {
        setSkipped(skipped + 1);
        setSkipMessage(`Skipped. The answer was ${problem.answer}`);
        setProblem(generateProblem(settings));
        setAnswer("");

        // On phones, tapping Skip can take focus away from the box and close the keyboard.
        // Putting the focus back right away keeps it open so you can type the next answer.
        if (inputRef.current) {
            inputRef.current.focus();
        }
    };

    const playAgain = () => {
        setScore(0);
        setSkipped(0);
        setSkipMessage("");
        setAnswer("");
        setProblem(generateProblem(settings));
        setTimeLeft(duration);
    };

    if (timeLeft === 0) {
        return (
            <RoundResults
                mode="Arithmetic"
                duration={duration}
                score={score}
                skipped={skipped}
                onPlayAgain={playAgain}
                onChangeSettings={onChangeSettings}
            />
        );
    }

    return (
        // On phones the card sits near the top (justify-start) instead of the middle, so the problem
        // and the answer box stay visible above the keyboard. Bigger screens keep it centered.
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-start px-6 pb-12 pt-24 sm:justify-center sm:pt-28 lg:py-12">
            <div className="mb-4 flex justify-between font-semibold text-slate-600">
                <span>Seconds left: {timeLeft}</span>
                <span>
                    Score: {score} · Skipped: {skipped}
                </span>
            </div>

            <div className="flex flex-col items-center rounded-md border-2 border-slate-800 bg-white px-6 py-10 shadow-[5px_5px_0_0_#1e293b] sm:p-12">
                {/* Smaller on phones so the whole problem fits on one line. The "\u00A0" is a non-breaking
                    space: it glues the "=" to the last number, so "=" can never end up alone on a new line. */}
                <p className="text-center text-4xl font-bold text-slate-900 sm:text-5xl">{problem.question}{"\u00A0"}=</p>

                <input
                    type="text"
                    inputMode="numeric"
                    ref={inputRef}
                    autoFocus
                    value={answer}
                    onChange={handleAnswerChange}
                    aria-label="Your answer"
                    className="mt-8 w-40 rounded-md border-2 border-slate-800 px-3 py-2 text-center text-3xl text-slate-900 focus:outline-none"
                />

                {/* onMouseDown + preventDefault stops the button from taking focus away from the
                    answer box (same trick as CardButtons in hbo-mini), so you can keep typing right away. */}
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
