// A small graph-paper grid from -6 to 6, with a line through two points.
// The two points sit exactly on grid corners, so you can count rise over run.

const size = 6; // the grid goes from -size to size
const unit = 24; // pixels per square (a bit bigger so the numbers fit)
const width = size * 2 * unit;

// Graph coordinates -> SVG pixels. SVG's y grows downward, so y is flipped.
function toPixelX(x) {
    return (x + size) * unit;
}

function toPixelY(y) {
    return (size - y) * unit;
}

export default function SlopeGraph({ x1, y1, x2, y2 }) {
    const gridNumbers = [];
    for (let i = -size; i <= size; i++) {
        gridNumbers.push(i);
    }

    // Stretch the line from the left edge to the right edge of the grid.
    // Anything that goes past the top or bottom just gets cut off by the SVG.
    const slope = (y2 - y1) / (x2 - x1);
    const leftY = y1 + slope * (-size - x1);
    const rightY = y1 + slope * (size - x1);

    return (
        <svg viewBox={`0 0 ${width} ${width}`} className="w-52 rounded-md border-2 border-slate-800 bg-white sm:w-72">
            {/* grid lines */}
            {gridNumbers.map((n) => (
                <g key={n} stroke="#e2e8f0" strokeWidth="1">
                    <line x1={toPixelX(n)} y1="0" x2={toPixelX(n)} y2={width} />
                    <line x1="0" y1={toPixelY(n)} x2={width} y2={toPixelY(n)} />
                </g>
            ))}

            {/* x and y axes */}
            <line x1="0" y1={toPixelY(0)} x2={width} y2={toPixelY(0)} stroke="#64748b" strokeWidth="1.5" />
            <line x1={toPixelX(0)} y1="0" x2={toPixelX(0)} y2={width} stroke="#64748b" strokeWidth="1.5" />

            {/* the line */}
            <line x1={toPixelX(-size)} y1={toPixelY(leftY)} x2={toPixelX(size)} y2={toPixelY(rightY)} stroke="#1e293b" strokeWidth="2.5" />

            {/* the two points */}
            <circle cx={toPixelX(x1)} cy={toPixelY(y1)} r="4.5" fill="#1e293b" />
            <circle cx={toPixelX(x2)} cy={toPixelY(y2)} r="4.5" fill="#1e293b" />

            {/* Numbers along both axes (-5 to 5, skipping 0 which gets one label at the center).
                They're drawn last with a white outline, so they stay readable even where the line crosses them. */}
            <g fontSize="12" fill="#64748b" stroke="white" strokeWidth="3" paintOrder="stroke">
                {gridNumbers.map((n) => {
                    if (n === 0 || n === -size || n === size) return null;

                    return (
                        <g key={n}>
                            <text x={toPixelX(n)} y={toPixelY(0) + 14} textAnchor="middle">
                                {n}
                            </text>
                            <text x={toPixelX(0) - 5} y={toPixelY(n) + 4} textAnchor="end">
                                {n}
                            </text>
                        </g>
                    );
                })}
                <text x={toPixelX(0) - 5} y={toPixelY(0) + 14} textAnchor="end">
                    0
                </text>
            </g>
        </svg>
    );
}
