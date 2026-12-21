import { useState } from "react";

import ArithmeticSetup from "../src/components/ArithmeticSetup.jsx";
import ArithmeticGame from "../src/components/ArithmeticGame.jsx";

// Same defaults. Numbers are kept as strings because they come from
// text inputs - they get turned into real numbers when the game uses them.
const defaultSettings = {
    addition: true,
    subtraction: true,
    multiplication: true,
    division: true,

    addMin1: "2",
    addMax1: "100",
    addMin2: "2",
    addMax2: "100",

    mulMin1: "2",
    mulMax1: "12",
    mulMin2: "2",
    mulMax2: "100",

    duration: "120",
};

export default function Arithmetic() {
    // Settings live here (not inside the setup form) so they're kept
    // when the user finishes a round and goes back to change something.
    const [settings, setSettings] = useState(defaultSettings);
    const [isPlaying, setIsPlaying] = useState(false);

    let content;
    if (isPlaying) {
        content = <ArithmeticGame settings={settings} onChangeSettings={() => setIsPlaying(false)} />;
    } else {
        content = <ArithmeticSetup settings={settings} setSettings={setSettings} onStart={() => setIsPlaying(true)} />;
    }

    return (
        <>
            {/* React 19 moves <title> and <meta> into the page's <head> for us,
                so this page gets its own title in the browser tab and on Google. */}
            <title>Arithmetic Speed Drill – Timed Mental Math | Scratchwork</title>
            <meta
                name="description"
                content="Timed mental math practice like Zetamac: addition, subtraction, multiplication and division. Pick your own number ranges and time limit."
            />
            {content}
        </>
    );
}
