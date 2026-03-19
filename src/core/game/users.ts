export type Role = "ExpBio" | "BioInfo" | "CO" | "SO" | "PD";

export type User = {
    id: string;
    password: string;
    name: string;
    role: Role;
};

export const USERS: User[] = [
    {
        id: "HP-2417",
        password: "In7egr!ty#42",
        name: "HP-2417",
        role: "ExpBio",
    },
    {
        id: "HP-0864",
        password: "In7egr!ty#42",
        name: "HP-0864",
        role: "BioInfo",
    },
    {
        id: "HP-3152",
        password: "In7egr!ty#42",
        name: "HP-3152",
        role: "CO",
    },
    {
        id: "HP-8903",
        password: "In7egr!ty#42",
        name: "HP-8903",
        role: "SO",
    },
    {
        id: "HP-5413",
        password: "In7egr!ty#42",
        name: "HP-5413",
        role: "PD",
    },
];

export function authenticate(id: string, password: string) {
    return USERS.find((u) => u.id === id && u.password === password);
}
