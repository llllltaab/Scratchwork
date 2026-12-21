import { useState } from "react";
import { Link } from "react-router";

// One checkbox row with a short example under it.
function TypeCheckbox({ name, label, example, checked, onChange }) {
    return (
        <div>
            <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                <input type="checkbox" name={name} checked={checked} onChange={onChange} className="h-5 w-5 accent-slate-800" />
                {label}
            </label>
            <p className="ml-8 mt-1 text-sm text-slate-500">{example}</p>
        </div>
    );
}

export default function AlgebraSetup({ settings, setSettings, onStart }) {
    const [errorMessage, setErrorMessage] = useState("");

    // One change handler for every input: the input's `name` says which setting it is.
    const handleChange = (e) => {
        const name = e.target.name;
        let value = e.target.value;

        if (e.target.type === "checkbox") {
            value = e.target.checked;
        }

        setSettings({ ...settings, [name]: value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!settings.solveForX && !settings.systems && !settings.graphSlope && !settings.pointsSlope) {
            setErrorMessage("Pick at least one question type.");
            return;
        }

        setErrorMessage("");
        onStart();
    };

    return (
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 pb-12 pt-28 lg:py-12">
            <Link to="/" className="mb-6 self-start font-semibold text-slate-600 transition-colors hover:text-slate-900">
                ← Back to subjects
            </Link>

            <form onSubmit={handleSubmit} className="rounded-md border-2 border-slate-800 bg-white p-6 shadow-[5px_5px_0_0_#1e293b] sm:p-8">
                <h1 className="font-hand text-5xl font-bold text-slate-800">Algebra I</h1>
                <p className="mt-1 text-slate-500">Solve as many problems as you can before time runs out.</p>

                <div className="mt-8 flex flex-col gap-y-5">
                    <TypeCheckbox name="solveForX" label="Solve for x" example="3x + 5 = 17" checked={settings.solveForX} onChange={handleChange} />
                    <TypeCheckbox name="systems" label="Systems of equations" example="2x + y = 7 and x − y = 2" checked={settings.systems} onChange={handleChange} />
                    <TypeCheckbox name="graphSlope" label="Slope from a graph" example="Count rise over run on a small grid" checked={settings.graphSlope} onChange={handleChange} />
                    <TypeCheckbox name="pointsSlope" label="Slope from two points" example="(1, 3) and (4, 9)" checked={settings.pointsSlope} onChange={handleChange} />

                    <hr className="border-slate-200" />

                    <TypeCheckbox
                        name="fractions"
                        label="Include fractions"
                        example="Some questions will have easy fractions like 1/2 or 3/4. Type them as 3/4."
                        checked={settings.fractions}
                        onChange={handleChange}
                    />

                    <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                        Duration
                        <select
                            name="duration"
                            value={settings.duration}
                            onChange={handleChange}
                            className="rounded-md border-2 border-slate-300 bg-white px-2 py-1 font-normal focus:border-slate-800 focus:outline-none"
                        >
                            <option value="120">120 seconds</option>
                            <option value="180">180 seconds</option>
                            <option value="300">300 seconds</option>
                            <option value="600">600 seconds</option>
                        </select>
                    </label>
                </div>

                {errorMessage && <p className="mt-6 text-sm font-semibold text-red-600">{errorMessage}</p>}

                <button
                    type="submit"
                    className="mt-8 w-full cursor-pointer rounded-md border-2 border-slate-800 bg-slate-800 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
                >
                    Start
                </button>
            </form>
        </main>
    );
}
