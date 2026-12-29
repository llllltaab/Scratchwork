import { useState, useEffect } from "react";
import { Link } from "react-router";
import { ChevronUp, ChevronDown, HistoryIcon } from "lucide-react";

import ModeCard from "../src/components/ModeCard.jsx";
import DescriptionCard from "../src/components/DescriptionCard.jsx";

// Add, remove or reorder subjects here. Set comingSoon: false to make one playable.
const subjects = [
    { id: "arithmetic", symbol: "+ − × ÷", title: "Arithmetic", description: "Addition, subtraction, multiplication and division.", comingSoon: false },
    { id: "algebra-1", symbol: "y = mx + b", title: "Algebra I", description: "Linear equations, slopes and solving for x.", comingSoon: false },
    { id: "geometry", symbol: "πr²", title: "Geometry", description: "Shapes, angles, areas and proofs.", comingSoon: true, comingSoonText: "Coming January 5" },
    { id: "calculus-1", symbol: "dy/dx", title: "Calculus I", description: "Limits, derivatives and their uses.", comingSoon: true },
    { id: "calculus-2", symbol: "Σ aₙ", title: "Calculus II", description: "Integrals, sequences and series.", comingSoon: true },
    { id: "calculus-3", symbol: "∇f(x, y, z)", title: "Calculus III", description: "Multivariable calculus and vector fields.", comingSoon: true },
    { id: "discrete", symbol: "A ∪ B", title: "Discrete Math", description: "Logic, sets, counting and graphs.", comingSoon: true },
];

export default function Home() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [openedTitle, setOpenedTitle] = useState(null);


    const handlePopupOpen = (title) => {
        setOpenedTitle(title);
    }

    const handlePopupClose = () => {
        setOpenedTitle(null);
    }

    // Same as hbo-mini: % wraps around, so "next" on the last card goes back to the first.
    const goToNext = () => {
        setActiveIndex((prev) => (prev + 1) % subjects.length);
    };

    const goToPrev = () => {
        setActiveIndex((prev) => (prev - 1 + subjects.length) % subjects.length);
    };

    // Swiping on phones: remember where the finger touched down, then compare
    // with where it lifted. More than 50px up = next card, more than 50px down = previous.
    const [touchStartY, setTouchStartY] = useState(null);

    const handleTouchStart = (e) => {
        setTouchStartY(e.touches[0].clientY);
    };

    const handleTouchEnd = (e) => {
        if (touchStartY === null) return;

        const distance = touchStartY - e.changedTouches[0].clientY;

        if (distance > 50) {
            goToNext();
        }
        if (distance < -50) {
            goToPrev();
        }

        setTouchStartY(null);
    };

    // Arrow keys move the carousel. The setter is written out here (instead of calling
    // goToNext) so this effect doesn't depend on anything and only runs once.
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "ArrowDown") {
                e.preventDefault(); // stop the page from scrolling too
                setActiveIndex((prev) => (prev + 1) % subjects.length);
            }
            if (e.key === "ArrowUp") {
                e.preventDefault();
                setActiveIndex((prev) => (prev - 1 + subjects.length) % subjects.length);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    return (
        <main className="mx-auto flex h-dvh max-w-5xl flex-col items-center overflow-hidden px-6 py-8">
            {/* React 19 moves these into the page's <head>. Each page brings its own description,
                so Google never sees two at once. */}
            <title>Scratchwork – Timed Math Practice: Arithmetic & Algebra I</title>
            <meta
                name="description"
                content="Free timed math drills. Sharpen your mental arithmetic like Zetamac, or practice Algebra I: solving for x, systems of equations and finding the slope."
            />
            {
                openedTitle && <DescriptionCard onClose={handlePopupClose} title={openedTitle} />
            }

            {/* Top-right corner: History + How to play. On phones only the icons show
                (text is hidden), otherwise they'd bump into the logo on the left. */}
            <div className="absolute right-6 top-6 flex items-center gap-x-5 font-semibold text-slate-600 sm:right-12 sm:top-10">
                <Link to="/history" aria-label="History" className="flex items-center gap-x-2 transition-colors hover:text-slate-900">
                    <span className="hidden sm:inline">History</span>
                    <HistoryIcon className="h-5 w-5" />
                </Link>
            </div>

            {/* mt-14 on phones pushes the title below the logo / "How to play" row so they don't overlap */}
            <header className="mt-14 text-center sm:mt-16 lg:mt-0">
                <h1 className="font-hand text-5xl font-bold text-doodle sm:text-6xl">What are we solving today?</h1>

                {/* hand-drawn underline: one slightly wavy line, like it was drawn with a pen */}
                <svg viewBox="0 0 300 12" className="mx-auto -mt-1 w-64 text-doodle sm:w-80" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M4 8 C 60 3, 120 10, 180 6 S 270 4, 296 7" />
                </svg>

                <p className="mt-3 text-slate-500">Pick a subject and start practicing.</p>
            </header>

            {/* overflow-hidden: the cards sliding out go past the edges of this box while
          they animate. Without clipping, that briefly makes the page taller, the scrollbar
          pops in and out, and the whole page jumps sideways. */}
            <section
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                // touch-none: on this area the phone's browser no longer uses vertical swipes to pull
                // the whole page up and down. Our swipe code above handles them instead. Taps still work.
                className="relative mt-4 flex min-h-0 w-full flex-1 touch-none items-center justify-center overflow-hidden"
            >
                {subjects.map((subject, index) => {
                    // How far this card is from the active one. Because the carousel wraps,
                    // we take the shorter way around: with 7 cards, the last card is -1 from the first, not +6.
                    let offset = index - activeIndex;
                    if (offset > subjects.length / 2) offset -= subjects.length;
                    if (offset < -subjects.length / 2) offset += subjects.length;

                    return (
                        <ModeCard
                            key={subject.id}
                            {...subject}
                            to={`/play/${subject.id}`}
                            offset={offset}
                            onSelect={() => setActiveIndex(index)}
                            onOpen={() => handlePopupOpen(subject.title)}
                        />
                    );
                })}

                {/* up / down buttons with the dots between them, on the right side */}
                {/* hidden on phones: there it would sit on top of the card, and swiping does the same job */}
                <div className="absolute right-0 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-y-3 sm:flex">
                    <button
                        type="button"
                        onClick={goToPrev}
                        aria-label="Previous subject"
                        className="rounded-full border-2 border-slate-800 bg-white p-1.5 text-slate-800 transition-colors hover:bg-slate-100"
                    >
                        <ChevronUp className="h-5 w-5" />
                    </button>

                    {subjects.map((subject, index) => (
                        <button
                            key={subject.id}
                            type="button"
                            onClick={() => setActiveIndex(index)}
                            aria-label={subject.title}
                            className={`w-2 rounded-full transition-all ${index === activeIndex ? "h-5 bg-slate-800" : "h-2 bg-slate-300 hover:bg-slate-400"}`}
                        />
                    ))}

                    <button
                        type="button"
                        onClick={goToNext}
                        aria-label="Next subject"
                        className="rounded-full border-2 border-slate-800 bg-white p-1.5 text-slate-800 transition-colors hover:bg-slate-100"
                    >
                        <ChevronDown className="h-5 w-5" />
                    </button>
                </div>
            </section>

            {/* phones get their own hint, since they have no arrow keys */}
            <p className="text-sm text-slate-400">
                <span className="sm:hidden">Swipe up or down, or tap a card to explore</span>
                <span className="hidden sm:inline">Use ↑ ↓ arrow keys or click a card to explore</span>
            </p>
        </main>
    );
}
