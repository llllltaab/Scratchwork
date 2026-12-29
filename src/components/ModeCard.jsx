import { Link } from "react-router";
import { CircleHelp } from 'lucide-react';

// Where a card sits, based on how far it is from the active one.
//  0 = center (the active card), -1 / 1 = peeking above / below, anything else = hidden.
const positions = {
  "-1": "-translate-y-[190px] scale-90 opacity-40 z-10 cursor-pointer",
  // hard offset shadow (no blur) = looks drawn on paper instead of glowing
  "0": "translate-y-0 scale-100 opacity-100 z-20 shadow-[5px_5px_0_0_#1e293b]",
  "1": "translate-y-[190px] scale-90 opacity-40 z-10 cursor-pointer",
};
const hiddenAbove = "-translate-y-[300px] scale-75 opacity-0 pointer-events-none";
const hiddenBelow = "translate-y-[300px] scale-75 opacity-0 pointer-events-none";

// comingSoonText: what the disabled button says on a card that isn't ready yet.
// Defaults to "Coming soon"; a subject can set its own, like "Coming January 5".
export default function ModeCard({ symbol, title, description, to, comingSoon = false, comingSoonText = "Coming soon", offset, onSelect, onOpen }) {
  const isActive = offset === 0;
  const position = positions[offset] ?? (offset < 0 ? hiddenAbove : hiddenBelow);

  return (
    // Every card is stacked in the same spot (absolute) and moved with translate-y,
    // so when activeIndex changes the cards slide/fade into their new place.
    <div
      onClick={isActive ? undefined : onSelect}
      className={`absolute flex w-full max-w-md flex-col items-center rounded-md border-2 border-slate-800 bg-white px-8 py-8 text-center transition-all duration-500 ${position}`}
    >
      <span className="font-math text-5xl italic text-slate-700">{symbol}</span>
      <h2 className="mt-3 text-3xl font-bold text-slate-900">{title}</h2>

      <button 
          type="button" 
          className="absolute right-6 top-6 font-semibold text-slate-600 transition-colors hover:text-slate-900"
          onClick={onOpen}
      >
        <CircleHelp className="h-5 w-5"/>
      </button>

      {/* Description + button only show on the active card. `inert` makes the hidden
          ones unclickable and skipped by Tab, so you can't press a button you can't see. */}
      <div inert={!isActive} className={`flex flex-col items-center transition-opacity duration-500 ${isActive ? "opacity-100" : "opacity-0"}`}>
        <p className="mt-2 text-slate-500">{description}</p>

        {comingSoon ? (
          <button type="button" disabled className="mt-6 rounded-md border-2 border-dashed border-slate-300 px-10 py-3 font-semibold text-slate-400">
            {comingSoonText}
          </button>
        ) : (
          <Link to={to} className="mt-6 rounded-md border-2 border-slate-800 bg-slate-800 px-10 py-3 font-semibold text-white transition-colors hover:bg-slate-700">
            Start
          </Link>
        )}
      </div>
    </div>
  );
}
