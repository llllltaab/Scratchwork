import { useState } from "react";
import { Link } from "react-router";

// The small box for one number in a range, e.g. the "2" in (2 – 100).
function NumberBox({ name, value, onChange }) {
    return (
        <input
            type="text"
            inputMode="numeric"
            name={name}
            value={value}
            onChange={onChange}
            className="w-16 rounded-md border-2 border-slate-300 bg-white px-2 py-1 text-center text-slate-800 focus:border-slate-800 focus:outline-none"
        />
    );
}

const rangeFields = ["addMin1", "addMax1", "addMin2", "addMax2", "mulMin1", "mulMax1", "mulMin2", "mulMax2"];

export default function ArithmeticSetup({ settings, setSettings, onStart }) {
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

        if (!settings.addition && !settings.subtraction && !settings.multiplication && !settings.division) {
            setErrorMessage("Pick at least one operation.");
            return;
        }

        // Every range box must be a whole number, 1 or bigger (this also means we never divide by 0).
        const allNumbersValid = rangeFields.every((field) => {
            const number = Number(settings[field]);
            return settings[field] !== "" && Number.isInteger(number) && number >= 1;
        });

        if (!allNumbersValid) {
            setErrorMessage("Ranges can only have whole numbers of 1 or more.");
            return;
        }

        if (
            Number(settings.addMin1) > Number(settings.addMax1) ||
            Number(settings.addMin2) > Number(settings.addMax2) ||
            Number(settings.mulMin1) > Number(settings.mulMax1) ||
            Number(settings.mulMin2) > Number(settings.mulMax2)
        ) {
            setErrorMessage("In each range, the left number can't be bigger than the right one.");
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
                <h1 className="font-hand text-5xl font-bold text-slate-800">Arithmetic</h1>
                <p className="mt-1 text-slate-500">Solve as many problems as you can before time runs out.</p>

                <div className="mt-8 flex flex-col gap-y-5">
                    <div>
                        <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                            <input type="checkbox" name="addition" checked={settings.addition} onChange={handleChange} className="h-5 w-5 accent-slate-800" />
                            Addition
                        </label>
                        {/* Each "( _ – _ )" group is its own span, so on narrow phones a whole
                            group moves to the next line instead of leaving a lonely "(" behind. */}
                        <div className="ml-8 mt-2 flex flex-wrap items-center gap-2 text-slate-600">
                            <span className="flex items-center gap-2">
                                (<NumberBox name="addMin1" value={settings.addMin1} onChange={handleChange} />
                                –
                                <NumberBox name="addMax1" value={settings.addMax1} onChange={handleChange} />)
                            </span>
                            +
                            <span className="flex items-center gap-2">
                                (<NumberBox name="addMin2" value={settings.addMin2} onChange={handleChange} />
                                –
                                <NumberBox name="addMax2" value={settings.addMax2} onChange={handleChange} />)
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                            <input type="checkbox" name="subtraction" checked={settings.subtraction} onChange={handleChange} className="h-5 w-5 accent-slate-800" />
                            Subtraction
                        </label>
                        <p className="ml-8 mt-1 text-sm text-slate-500">Addition problems in reverse.</p>
                    </div>

                    <div>
                        <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                            <input type="checkbox" name="multiplication" checked={settings.multiplication} onChange={handleChange} className="h-5 w-5 accent-slate-800" />
                            Multiplication
                        </label>
                        <div className="ml-8 mt-2 flex flex-wrap items-center gap-2 text-slate-600">
                            <span className="flex items-center gap-2">
                                (<NumberBox name="mulMin1" value={settings.mulMin1} onChange={handleChange} />
                                –
                                <NumberBox name="mulMax1" value={settings.mulMax1} onChange={handleChange} />)
                            </span>
                            ×
                            <span className="flex items-center gap-2">
                                (<NumberBox name="mulMin2" value={settings.mulMin2} onChange={handleChange} />
                                –
                                <NumberBox name="mulMax2" value={settings.mulMax2} onChange={handleChange} />)
                            </span>
                        </div>
                    </div>

                    <div>
                        <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                            <input type="checkbox" name="division" checked={settings.division} onChange={handleChange} className="h-5 w-5 accent-slate-800" />
                            Division
                        </label>
                        <p className="ml-8 mt-1 text-sm text-slate-500">Multiplication problems in reverse.</p>
                    </div>

                    <label className="flex items-center gap-x-3 font-semibold text-slate-800">
                        Duration
                        <select
                            name="duration"
                            value={settings.duration}
                            onChange={handleChange}
                            className="rounded-md border-2 border-slate-300 bg-white px-2 py-1 font-normal focus:border-slate-800 focus:outline-none"
                        >
                            <option value="30">30 seconds</option>
                            <option value="60">60 seconds</option>
                            <option value="120">120 seconds</option>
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
