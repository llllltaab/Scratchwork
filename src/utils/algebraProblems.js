// Everything about making and checking Algebra I problems lives here (no React in this file).
//
// The main trick, same as subtraction/division in Arithmetic: we pick the ANSWER first
// and build the question around it, so answers always come out clean.

// ---------- small helpers ----------

// Random whole number between min and max, both included.
function randomNumber(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// Random whole number between min and max that isn't 0.
function randomNonZero(min, max) {
    let number = 0;
    while (number === 0) {
        number = randomNumber(min, max);
    }
    return number;
}

function randomItem(list) {
    return list[randomNumber(0, list.length - 1)];
}

// Greatest common divisor, used to simplify fractions (4/6 -> 2/3).
function gcd(a, b) {
    a = Math.abs(a);
    b = Math.abs(b);
    while (b !== 0) {
        const temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

// A fraction is stored as { num, den }, always simplified, with the minus sign on top.
// Whole numbers are fractions too: 5 is { num: 5, den: 1 }.
function makeFraction(num, den = 1) {
    if (den < 0) {
        num = -num;
        den = -den;
    }
    const divisor = gcd(num, den);
    return { num: num / divisor, den: den / divisor };
}

// Fractions only get easy denominators.
const easyDenominators = [2, 3, 4, 5];

// With fractions turned on, only about 1 in 3 questions actually gets one.
function shouldUseFraction(fractionsOn) {
    return fractionsOn && Math.random() < 1 / 3;
}

// ---------- writing equations as text ----------

// One piece of an equation, like 3x or -5. coefficient can be a number or a fraction.
function term(coefficient, variable = "") {
    if (typeof coefficient === "number") {
        coefficient = makeFraction(coefficient);
    }
    return { coefficient, variable };
}

// Turns a list of terms into text: [3x, -5] -> "3x − 5", [1x] -> "x", [(1/2)x] -> "(1/2)x".
function writeSide(terms) {
    let text = "";

    terms.forEach((singleTerm) => {
        const num = singleTerm.coefficient.num;
        const den = singleTerm.coefficient.den;

        if (num === 0) return; // 0x or + 0 is just left out

        let size = String(Math.abs(num));
        if (den !== 1) {
            size = `(${Math.abs(num)}/${den})`;
        }
        if (size === "1" && singleTerm.variable !== "") {
            size = ""; // write "x", not "1x"
        }

        if (text === "") {
            const sign = num < 0 ? "−" : "";
            text = `${sign}${size}${singleTerm.variable}`;
        } else {
            const sign = num < 0 ? "−" : "+";
            text += ` ${sign} ${size}${singleTerm.variable}`;
        }
    });

    if (text === "") return "0";
    return text;
}

// How an answer is shown to the user, e.g. "3", "-2", "3/4".
export function formatFraction(fraction) {
    if (fraction.den === 1) return String(fraction.num);
    return `${fraction.num}/${fraction.den}`;
}

// ---------- the 4 question types ----------

function solveForXProblem(fractionsOn) {
    let equation;
    let answer;
    const useFraction = shouldUseFraction(fractionsOn); // decide once, then pick which kind

    if (useFraction && Math.random() < 0.5) {
        // Fraction in the ANSWER: 4x + 1 = 4  ->  x = 3/4.
        // a is a multiple of the denominator, so a·x is still a whole number.
        const den = randomItem(easyDenominators);
        let num = randomNonZero(-9, 9);
        while (num % den === 0) {
            num = randomNonZero(-9, 9);
        }
        const multiplier = randomNonZero(-2, 2);
        const a = den * multiplier;
        const b = randomNumber(-12, 12);
        const c = multiplier * num + b; // a·x + b

        equation = `${writeSide([term(a, "x"), term(b)])} = ${writeSide([term(c)])}`;
        answer = makeFraction(num, den);
    } else if (useFraction) {
        // Fraction in the EQUATION: (1/2)x + 3 = 7  ->  x = 8.
        // x is a multiple of the denominator, so (p/q)·x is still a whole number.
        const den = randomItem(easyDenominators);
        let num = randomNonZero(-4, 4);
        while (num % den === 0) {
            num = randomNonZero(-4, 4);
        }
        const coefficient = makeFraction(num, den);
        const x = coefficient.den * randomNonZero(-4, 4);
        const b = randomNumber(-12, 12);
        const c = (coefficient.num * x) / coefficient.den + b;

        equation = `${writeSide([term(coefficient, "x"), term(b)])} = ${writeSide([term(c)])}`;
        answer = makeFraction(x);
    } else if (Math.random() < 0.5) {
        // Two-step: 3x + 5 = 17
        const x = randomNumber(-10, 10);
        const a = randomNonZero(-9, 9);
        const b = randomNonZero(-15, 15);
        const c = a * x + b;

        equation = `${writeSide([term(a, "x"), term(b)])} = ${writeSide([term(c)])}`;
        answer = makeFraction(x);
    } else {
        // x on both sides: 5x − 3 = 2x + 9
        const x = randomNumber(-10, 10);
        const a = randomNonZero(-9, 9);
        let c = randomNonZero(-9, 9);
        while (c === a) {
            c = randomNonZero(-9, 9); // a and c can't match, or the x's cancel out
        }
        const b = randomNumber(-15, 15);
        const d = a * x + b - c * x;

        equation = `${writeSide([term(a, "x"), term(b)])} = ${writeSide([term(c, "x"), term(d)])}`;
        answer = makeFraction(x);
    }

    return {
        instruction: "Solve for x",
        lines: [equation],
        labels: ["x"],
        answers: [answer],
    };
}

function systemProblem(fractionsOn) {
    // ax + by = c
    // dx + ey = f
    let x = makeFraction(randomNumber(-6, 6));
    const y = makeFraction(randomNumber(-6, 6));
    let a = randomNonZero(-5, 5);
    let d = randomNonZero(-5, 5);

    if (shouldUseFraction(fractionsOn)) {
        // x becomes a fraction like 3/2. a and d are multiples of its denominator,
        // so a·x and d·x are still whole numbers.
        const den = randomItem([2, 3]);
        let num = randomNonZero(-9, 9);
        while (num % den === 0) {
            num = randomNonZero(-9, 9);
        }
        x = makeFraction(num, den);
        a = den * randomNonZero(-2, 2);
        d = den * randomNonZero(-2, 2);
    }

    let b = randomNonZero(-5, 5);
    let e = randomNonZero(-5, 5);

    // If a·e equals b·d, the two lines are parallel (no single answer), so pick again.
    while (a * e === b * d) {
        b = randomNonZero(-5, 5);
        e = randomNonZero(-5, 5);
    }

    const c = (a * x.num) / x.den + b * y.num;
    const f = (d * x.num) / x.den + e * y.num;

    return {
        instruction: "Solve the system",
        lines: [
            `${writeSide([term(a, "x"), term(b, "y")])} = ${writeSide([term(c)])}`,
            `${writeSide([term(d, "x"), term(e, "y")])} = ${writeSide([term(f)])}`,
        ],
        labels: ["x", "y"],
        answers: [x, y],
    };
}

// Picks a slope as rise / run. Whole-number slopes most of the time,
// an easy fraction like 2/3 sometimes when fractions are on.
function pickSlope(fractionsOn) {
    if (shouldUseFraction(fractionsOn)) {
        const run = randomItem(easyDenominators);
        let rise = randomNonZero(-4, 4);
        while (rise % run === 0) {
            rise = randomNonZero(-4, 4);
        }
        return { rise, run };
    }

    const slope = randomItem([-3, -2, -1, 0, 1, 2, 3]);
    const run = randomItem([1, 2]);
    return { rise: slope * run, run };
}

// Picks two points with the given rise/run that both fit between -limit and limit.
function pickTwoPoints(rise, run, limit) {
    const x1 = randomNumber(-limit, limit - run);
    const lowestY = Math.max(-limit, -limit - rise);
    const highestY = Math.min(limit, limit - rise);
    const y1 = randomNumber(lowestY, highestY);

    return { x1, y1, x2: x1 + run, y2: y1 + rise };
}

function graphSlopeProblem(fractionsOn) {
    const slope = pickSlope(fractionsOn);
    const points = pickTwoPoints(slope.rise, slope.run, 5); // the graph goes from -6 to 6

    return {
        instruction: "Find the slope of the line",
        lines: [],
        graph: points,
        labels: ["slope"],
        answers: [makeFraction(slope.rise, slope.run)],
    };
}

function twoPointsSlopeProblem(fractionsOn) {
    const slope = pickSlope(fractionsOn);
    const stretch = randomNumber(1, 2); // so the points aren't always right next to each other
    const points = pickTwoPoints(slope.rise * stretch, slope.run * stretch, 9);

    return {
        instruction: "Find the slope of the line through",
        lines: [`(${points.x1}, ${points.y1}) and (${points.x2}, ${points.y2})`],
        labels: ["slope"],
        answers: [makeFraction(slope.rise, slope.run)],
    };
}

// ---------- used by the game ----------

export function generateProblem(settings) {
    const types = [];

    if (settings.solveForX) types.push("solveForX");
    if (settings.systems) types.push("systems");
    if (settings.graphSlope) types.push("graphSlope");
    if (settings.pointsSlope) types.push("pointsSlope");

    const type = randomItem(types);

    if (type === "solveForX") return solveForXProblem(settings.fractions);
    if (type === "systems") return systemProblem(settings.fractions);
    if (type === "graphSlope") return graphSlopeProblem(settings.fractions);
    return twoPointsSlopeProblem(settings.fractions);
}

// Checks what the user typed against the right answer.
// Accepts "3", "-3", "3/4", "-3/4", equal fractions like "6/8", and decimals like "0.75".
export function isCorrect(typed, answer) {
    const text = typed.trim().replace("−", "-");
    if (text === "") return false;

    if (text.includes("/")) {
        const parts = text.split("/");
        if (parts.length !== 2 || parts[0].trim() === "" || parts[1].trim() === "") return false;

        const num = Number(parts[0]);
        const den = Number(parts[1]);
        if (!Number.isInteger(num) || !Number.isInteger(den) || den === 0) return false;

        // a/b equals c/d when a·d equals c·b
        return num * answer.den === answer.num * den;
    }

    const value = Number(text);
    if (!Number.isFinite(value)) return false;

    return Math.abs(value - answer.num / answer.den) < 0.000000001;
}
