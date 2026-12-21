import { Link } from "react-router";

// Shown for any URL that doesn't match a real page (the path="*" route in App.jsx).
export default function NotFound() {
    return (
        <main className="mx-auto flex min-h-screen max-w-xl flex-col justify-center px-6 pb-12 pt-28 lg:py-12">
            <title>Page not found | Scratchwork</title>

            <div className="rounded-md border-2 border-slate-800 bg-white p-10 text-center shadow-[5px_5px_0_0_#1e293b]">
                <p className="font-math text-6xl italic text-slate-700">404</p>
                <h1 className="mt-3 font-hand text-5xl font-bold text-slate-800">Page not found</h1>
                <p className="mt-2 text-slate-500">This page doesn't exist. Maybe it got erased?</p>

                <Link
                    to="/"
                    className="mt-8 inline-block rounded-md border-2 border-slate-800 bg-slate-800 px-10 py-3 font-semibold text-white transition-colors hover:bg-slate-700"
                >
                    Back to subjects
                </Link>
            </div>
        </main>
    );
}
