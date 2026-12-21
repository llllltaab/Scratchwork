import { description } from "../utils/descriptions";
import { useEffect } from "react";

// Same look as the active ModeCard: ink border, white paper, hard shadow (no glow).
export default function DescriptionCard({ onClose, title }) {

    // Escape closes the popup. The listener only exists while the popup is on screen:
    // it's added when this component appears and removed (cleanup) when it disappears.
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                onClose();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [onClose]);

    return (
        // fixed + inset-0 = covers the whole screen, on top of everything (z-50).
        // The see-through dark background dims the page behind, and flex centers the card.
        <div 
           className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/20 px-6"
           onClick={onClose}
        >
            <div 
               className="flex w-full max-w-md flex-col items-center rounded-md border-2 border-slate-800 bg-white px-8 py-8 text-center shadow-[5px_5px_0_0_#1e293b]"
               onClick={(e) => {
                  e.stopPropagation();
               }}
            >
                <p className="leading-relaxed text-slate-600">{description[title]}</p>

                <button
                    type="button"
                    onClick={onClose}
                    className="mt-6 cursor-pointer rounded-md border-2 border-slate-800 bg-slate-800 px-10 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
                >
                    Go to subjects
                </button>
            </div>
        </div>
    )
}
