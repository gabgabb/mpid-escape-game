type Question = {
    question: string;
    answers: string[];
    correct: number;
    points: number;
};

export const QUESTIONS: Question[] = [
    {
        question: "Laboratories energy consumption compared to offices:",
        answers: ["Same", "Twice as much", "5–10 times more", "Half as much"],
        correct: 2,
        points: 1,
    },
    {
        question: "A –80°C freezer consumes per year:",
        answers: ["500 kWh", "1,500 kWh", "6,000–8,000 kWh", "20,000 kWh"],
        correct: 2,
        points: 1,
    },
    {
        question:
            "Increasing the temperature of a –80 °C freezer to –70 °C can reduce energy consumption by approximately:",
        answers: ["5%", "20–40%", "60%", "80%"],
        correct: 1,
        points: 1,
    },
    {
        question:
            "A chemical fume hood left fully open can consume as much energy as:",
        answers: ["Fridge", "Computer", "3–4 homes", "Freezer"],
        correct: 2,
        points: 1,
    },
    {
        question:
            "Life science laboratories generate approximately how much plastic waste globally each year?",
        answers: ["500k tons", "1M", "5.5M", "20M"],
        correct: 2,
        points: 1,
    },
    {
        question:
            "A single autoclave sterilization cycle can consume approximately:",
        answers: ["5L", "20L", "100-200L", "500L"],
        correct: 2,
        points: 1,
    },
    {
        question: "Single-pass cooling systems used in laboratories can waste:",
        answers: ["5L/day", "20L/day", "Hundreds L/day", "Less than 1L/day"],
        correct: 2,
        points: 1,
    },
    {
        question:
            "In many research institutions, the largest share of emissions comes from:",
        answers: [
            "Electricity use",
            "Researcher commuting",
            "Purchasing equipment and consumables",
            "Heating of buildings",
        ],
        correct: 2,
        points: 1,
    },
    {
        question:
            "A round-trip flight between Europe and New York generates approximately:",
        answers: ["200 kgCO²", "500 kgCO²", "2 tCO²", "10 tCO²"],
        correct: 2,
        points: 1,
    },
    {
        question:
            "At some universities, academic air travel can represent up to:",
        answers: ["5%", "10%", "25%", "50%"],
        correct: 3,
        points: 1,
    },
];
