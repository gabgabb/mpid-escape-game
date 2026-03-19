import { QUESTIONS } from "@/src/core/game/qcmQuestions";
import clsx from "clsx";
import { useState } from "react";

export function QCMPage() {
    const [step, setStep] = useState<number>(0);
    const [score, setScore] = useState<number>(0);
    const [selected, setSelected] = useState<number | null>(null);
    const [finished, setFinished] = useState<boolean>(false);
    const [showAnswer, setShowAnswer] = useState<boolean>(false);
    const progress = ((step + (showAnswer ? 1 : 0)) / QUESTIONS.length) * 100;

    const current = QUESTIONS[step];

    function validate() {
        if (selected === null) return;

        if (!showAnswer) {
            setShowAnswer(true);

            if (selected === current.correct) {
                setScore((s) => s + current.points);
            }

            return;
        }

        setSelected(null);
        setShowAnswer(false);

        if (step + 1 < QUESTIONS.length) {
            setStep(step + 1);
        } else {
            setFinished(true);
        }
    }

    function getResult() {
        if (score < 4) {
            return {
                text: "Environmental impact poorly assessed. Scientific responsibility remains questionable.",
                color: "text-red-400",
            };
        }

        if (score < 7) {
            return {
                text: "Partial awareness detected. Further improvements required.",
                color: "text-yellow-400",
            };
        }

        return {
            text: "The EU would appreciate and support your commitment to green charter.",
            color: "text-green-400",
        };
    }

    if (finished) {
        const result = getResult();

        return (
            <div className="bg-background flex h-full flex-col items-center gap-6 overflow-y-auto pt-5 pt-10 pb-10 font-mono">
                <h2 className="text-lg text-green-300">
                    Impact Assessment Result
                </h2>

                <p className={clsx("max-w-md text-center", result.color)}>
                    {result.text}
                </p>

                <p className="text-sm text-(--text-secondary)">
                    Score: {score}
                </p>
                <div className="flex flex-col gap-2.5 text-justify">
                    <p className="max-w-lg text-sm text-(--text-secondary)">
                        Your investigation revealed serious scientific
                        misconduct. Large numbers of biological samples have
                        been collected and stored, yet their origin and
                        reliability remain uncertain.
                    </p>
                    <p className="max-w-lg text-sm text-(--text-secondary)">
                        Significant laboratory resources have already been
                        consumed: energy, plastics, chemicals, and storage
                        capacity.
                    </p>
                    <p className="max-w-lg text-sm text-(--text-secondary)">
                        Continuing this project would require starting the
                        research from scratch, using additional materials,
                        energy, and time.
                    </p>
                    <p className="max-w-lg text-sm text-(--text-secondary)">
                        Science advances through discovery — but also through
                        integrity and responsibility. The question now is not
                        only scientific. It is also environmental.
                    </p>
                </div>
                <div className="flex flex-col gap-2">
                    Sources :
                    <ul className="flex flex-col items-center gap-2 text-sm text-(--text-secondary)">
                        <li>
                            <a
                                href={"https://mygreenlab.org/resources/waste/"}
                                target="_blank"
                                className="text-blue-300 hover:underline"
                            >
                                Mygreenlab
                            </a>
                        </li>
                        <li>
                            <a
                                href={
                                    "https://www.waldner.de/en/about-us/magazine/sustainability-in-the-laboratory-benefits-first-steps/"
                                }
                                target="_blank"
                                className="text-blue-300 hover:underline"
                            >
                                Waldner
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-background flex h-full flex-col items-center font-mono text-(--text-primary)">
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                <div
                    className="h-full bg-green-400 transition-all duration-500"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <div className="flex w-full flex-col items-center gap-8 overflow-y-auto pb-10">
                <h2 className="mt-10 text-lg text-green-300">
                    Environmental Impact Assessment
                </h2>

                <p className="max-w-xl text-center text-sm">
                    {current.question}
                </p>

                <div className="grid grid-cols-2 gap-3">
                    {current.answers.map((a, i) => {
                        const isCorrect = i === current.correct;
                        const isSelected = selected === i;

                        return (
                            <button
                                key={i}
                                onClick={() => !showAnswer && setSelected(i)}
                                className={clsx(
                                    "h-16 w-80 rounded-lg border px-4 py-2 text-left transition",

                                    !showAnswer &&
                                        "border-(--border-soft) hover:border-green-400/40",

                                    !showAnswer &&
                                        isSelected &&
                                        "border-green-400 bg-green-500/10",

                                    showAnswer &&
                                        isCorrect &&
                                        "border-green-400 bg-green-500/20 text-green-300",

                                    showAnswer &&
                                        isSelected &&
                                        !isCorrect &&
                                        "border-red-400 bg-red-500/20 text-red-300",

                                    showAnswer &&
                                        !isSelected &&
                                        !isCorrect &&
                                        "opacity-40",
                                )}
                            >
                                {a}
                            </button>
                        );
                    })}
                </div>
                {showAnswer && (
                    <div className="max-w-xl space-y-2 text-center text-sm">
                        <p
                            className={clsx(
                                selected === current.correct
                                    ? "text-green-400"
                                    : "text-red-400",
                            )}
                        >
                            {selected === current.correct
                                ? "Correct"
                                : "Incorrect"}
                        </p>
                    </div>
                )}

                <button
                    onClick={validate}
                    className="rounded-lg border border-green-400/40 px-8 py-4 text-green-300 hover:bg-green-500/10"
                >
                    {showAnswer ? "Continue" : "Validate"}
                </button>
            </div>
        </div>
    );
}
