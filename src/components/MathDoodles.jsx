// Decorative handwritten math scribbles that sit behind every page.
const text = "absolute font-hand text-doodle whitespace-nowrap";
const shape = "absolute text-doodle";

function Triangle({ className }) {
  return (
    <svg viewBox="0 0 120 90" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
      <path d="M20 10 L20 70 L100 70 Z" />
      <path d="M20 62 H28 V70" />
      <g fill="currentColor" stroke="none" fontSize="16">
        <text x="4" y="45">a</text>
        <text x="62" y="34">c</text>
        <text x="56" y="88">a</text>
      </g>
    </svg>
  );
}

function Clock({ className }) {
  return (
    <svg viewBox="0 0 80 80" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="40" cy="40" r="34" />
      <path d="M40 9 V14 M71 40 H66 M40 71 V66 M9 40 H14" />
      <path d="M40 40 V20 M40 40 L52 48" />
    </svg>
  );
}

function BarChart({ className }) {
  const bars = [30, 44, 24, 54, 38, 48];
  return (
    <svg viewBox="0 0 120 80" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M4 74 H116" />
      {bars.map((h, i) => (
        <rect key={i} x={14 + i * 15} y={74 - h} width="10" height={h} />
      ))}
    </svg>
  );
}

function SineWave({ className }) {
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 112 V8 M16 14 L20 8 L24 14" />
      <path d="M10 60 H192 M186 56 L192 60 L186 64" />
      <path d="M20 60 C40 10 60 10 80 60 S120 110 140 60 S170 20 180 40" />
    </svg>
  );
}

function MathDoodles() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden select-none overflow-hidden lg:block">
      {/* left side */}
      <span className={`${text} left-[13%] top-[15%] -rotate-6 text-3xl`}>2 + 3 = 5</span>
      <Triangle className={`${shape} left-[11%] top-[28%] w-28`} />
      <span className={`${text} left-[12%] top-[52%] -rotate-3 text-3xl`}>√16 = 4</span>
      <span className={`${text} left-[11%] top-[71%] rotate-2 text-2xl`}>(a+b)² = a² + 2ab + b²</span>
      <BarChart className={`${shape} left-[12%] top-[81%] w-28`} />

      {/* right side */}
      <span className={`${text} right-[13%] top-[16%] -rotate-6 text-3xl`}>7 × 6 = 42</span>
      <Clock className={`${shape} right-[4%] top-[22%] w-20`} />
      <span className={`${text} right-[6%] top-[37%] text-2xl`}>x² − 4 = (x − 2)(x + 2)</span>
      <span className={`${text} right-[5%] top-[61%] -rotate-6 text-3xl underline decoration-1 underline-offset-8`}>48 ÷ 6 = 8</span>
      <span className={`${text} right-[4%] top-[79%] text-2xl`}>sin(θ)</span>
      <SineWave className={`${shape} right-[5%] top-[80%] w-48`} />
    </div>
  );
}

export default MathDoodles;
