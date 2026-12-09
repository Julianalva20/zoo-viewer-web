"use client";

type FilterProps = {
    category: string;
    setCategory: (value: string) => void;
};

const categories = [
    "All",
    "Mammals",
    "Birds",
    "Reptiles",
];

export default function Filter({
    category,
    setCategory,
}: FilterProps) {
    return (
        <div className="flex flex-wrap gap-3">

            {categories.map((item) => (
                <button
                    key={item}
                    aria-pressed={category === item}
                    onClick={() => setCategory(item)}
                    className={`px-6 py-3 rounded-lg font-medium transition ${category === item
                            ? "bg-[#65734B] text-white"
                            : "bg-[#D5DCC4] text-[#35412B] hover:bg-[#A3AD85]"
                        }`}
                >
                    {item}
                </button>
            ))}

        </div>
    );
}