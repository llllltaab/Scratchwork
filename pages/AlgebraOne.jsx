import { useState } from "react";

import AlgebraSetup from "../src/components/AlgebraSetup.jsx";
import AlgebraGame from "../src/components/AlgebraGame.jsx";

const defaultSettings = {
    solveForX: true,
    systems: true,
    graphSlope: true,
    pointsSlope: true,
    fractions: false,
    duration: "180",
};

// Same idea as the Arithmetic page: settings live here, and we show either the setup or the game.
export default function AlgebraOne() {
    const [settings, setSettings] = useState(defaultSettings);
    const [isPlaying, setIsPlaying] = useState(false);

    let content;
    if (isPlaying) {
        content = <AlgebraGame settings={settings} onChangeSettings={() => setIsPlaying(false)} />;
    } else {
        content = <AlgebraSetup settings={settings} setSettings={setSettings} onStart={() => setIsPlaying(true)} />;
    }

    return (
        <>
            {/* React 19 moves <title> and <meta> into the page's <head> for us. */}
            <title>Algebra I Practice – Solve for x, Systems & Slope | Scratchwork</title>
            <meta
                name="description"
                content="Timed Algebra I practice: solve for x, systems of two equations, slope from a graph and slope from two points. Fractions optional."
            />
            {content}
        </>
    );
}
