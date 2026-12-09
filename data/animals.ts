export type Animal = {
    id: number;
    name: string;
    category: string;
    habitat: string;
    diet: string;
    image: string;
    description: string;
};

export const animals: Animal[] = [
    {
        id: 1,
        name: "Tiger",
        category: "Mammals",
        habitat: "Forests and grasslands",
        diet: "Carnivore",
        image: "/images/Tiger.jpg",
        description:
            "Tigers are powerful big cats known for their distinctive orange and black stripes.",
    },
    {
        id: 2,
        name: "Macaw",
        category: "Birds",
        habitat: "Tropical rainforests",
        diet: "Omnivore",
        image: "/images/Birds.jpg",
        description:
            "Macaws are colourful parrots known for their intelligence and social behaviour.",
    },
    {
        id: 3,
        name: "Iguana",
        category: "Reptiles",
        habitat: "Tropical forests",
        diet: "Herbivore",
        image: "/images/Reptile.jpg",
        description:
            "Iguanas are reptiles commonly found in warm tropical environments.",
    },
    {
        id: 4,
        name: "Antelope",
        category: "Mammals",
        habitat: "Grasslands and savannas",
        diet: "Herbivore",
        image: "/images/mammal.jpg",
        description:
            "Antelopes are agile mammals known for their speed and distinctive horns.",
    },
];