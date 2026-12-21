import { Route, Routes } from "react-router"
import Home from "../pages/Home.jsx"
import Arithmetic from "../pages/Arithmetic.jsx"
import AlgebraOne from "../pages/AlgebraOne.jsx"
import History from "../pages/History.jsx"
import NotFound from "../pages/NotFound.jsx"
import Logo from "./components/Logo.jsx"

function App() {
  return (
    <>
      {/* Outside <Routes>, so it shows on every page */}
      <Logo />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/play/arithmetic" element={<Arithmetic />} />
        <Route path="/play/algebra-1" element={<AlgebraOne />} />
        <Route path="/history" element={<History />} />
        {/* "*" matches any URL. React Router always picks the most specific match,
            so this only shows when none of the real pages fit. */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  )
}

export default App
