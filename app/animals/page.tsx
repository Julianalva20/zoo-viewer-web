/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This page displays the ZooViewer animal directory.
 * It accepts search text and category selections from users.
 * React hooks manage the search and filtering state.
 * Animal records are filtered and displayed using reusable components.
 * Tailwind CSS provides responsive styling for different devices.
 */

"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";

import { animals } from "../../data/animals";
import AnimalCard from "../../components/AnimalCard";
import SearchBar from "../../components/SearchBar";
import Filter from "../../components/Filter";

function AnimalsContent() {
  const searchParams = useSearchParams();

  const initialCategory =
    searchParams.get("category")?.toLowerCase();

  const availableCategories = [
    "Mammals",
    "Birds",
    "Reptiles",
  ];

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState(
    availableCategories.find(
      (item) => item.toLowerCase() === initialCategory
    ) || "All"
  );

  // Filter animals by search and category
  const filteredAnimals = animals.filter((animal) => {
    const matchesSearch = animal.name
      .toLowerCase()
      .includes(search.toLowerCase().trim());

    const matchesCategory =
      category === "All" ||
      animal.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div>

      {/* Page heading */}
      <section className="bg-[#D5DCC4] py-16 px-6 text-center">

        <h1 className="text-4xl md:text-5xl font-bold mb-4">
          Explore Our Animals
        </h1>

        <p className="text-[#65734B] text-lg">
          Discover incredible wildlife from around the world.
        </p>

      </section>

      {/* Main page content */}
      <section className="max-w-7xl mx-auto px-6 py-12">

        {/* Search bar */}
        <div className="mb-6">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />
        </div>

        {/* Category filters */}
        <div className="mb-8">
          <Filter
            category={category}
            setCategory={setCategory}
          />
        </div>

        {/* Results counter */}
        <p className="text-gray-600 mb-6">
          Showing {filteredAnimals.length}{" "}
          {filteredAnimals.length === 1
            ? "animal"
            : "animals"}
        </p>

        {/* Animal cards */}
        {filteredAnimals.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

            {filteredAnimals.map((animal) => (
              <AnimalCard
                key={animal.id}
                animal={animal}
              />
            ))}

          </div>
        ) : (

          /* Empty search results */
          <div className="text-center py-20 bg-white rounded-xl">

            <h2 className="text-2xl font-bold mb-3">
              No animals found
            </h2>

            <p className="text-gray-500 mb-6">
              Try a different search or category.
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("All");
              }}
              className="bg-[#65734B] text-white px-6 py-3 rounded-lg hover:bg-[#53603D] transition"
            >
              Clear Filters
            </button>

          </div>
        )}

      </section>

    </div>
  );
}

export default function AnimalsPage() {
  return (
    <Suspense
      fallback={
        <div className="text-center py-20">
          Loading animals...
        </div>
      }
    >
      <AnimalsContent />
    </Suspense>
  );
}