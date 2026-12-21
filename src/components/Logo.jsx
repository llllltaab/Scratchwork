import { Link } from "react-router";

import logo from "../assets/logo.png";

// Logo + app name in the top-left corner. Rendered once in App.jsx (outside the routes),
// so it stays on every page. Clicking it takes you back to the subjects.
export default function Logo() {
    return (
        // The left positions keep the logo centered on the red margin line at every screen size.
        // z-40 keeps it above the page content but below the description popup (z-50).
        <Link to="/" className="absolute left-2 top-4 z-40 flex items-center sm:left-9 sm:top-8 lg:left-17">
            {/* alt="" because the name is written right next to it - otherwise screen readers would say it twice */}
            <img src={logo} alt="" className="h-12 w-12 sm:h-14 sm:w-14" />
            <span className="-ml-1 font-hand text-3xl font-bold text-slate-700 sm:text-4xl">Scratchwork</span>
        </Link>
    );
}
