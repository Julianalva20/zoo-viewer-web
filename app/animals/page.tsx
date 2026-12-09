/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This page displays the ZooViewer animal directory.
 * Animal records are retrieved from the Supabase REST API.
 * React hooks manage search, filtering, and loading states.
 * Asynchronous requests retrieve filtered animal records.
 * Tailwind CSS provides responsive styling for different devices.
 */

"use client";

import { Suspense, useState, useEffect } from "react";
import { useSearchParams } from "next/navigation";

import type { ComponentProps } from "react";
import AnimalCard from "../../components/AnimalCard";
import SearchBar from "../../components/SearchBar";
import Filter from "../../components/Filter";

type Animal = ComponentProps<typeof AnimalCard>["animal"];

function AnimalsContent() {
    const searchParams = useSearchParams();

    const initialCategory =
        searchParams.get("category")?.toLowerCase();

    const availableCategories = [
        "Mammals",
        "Birds",
        "Reptiles",
    ];

    // Search and category states
    const [search, setSearch] = useState("");

    const [category, setCategory] = useState(
        availableCategories.find(
            (item) => item.toLowerCase() === initialCategory
        ) || "All"
    );

    // API states
    const [animals, setAnimals] = useState<Animal[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // Retrieve animals from the REST API
    useEffect(() => {
        const controller = new AbortController();

        async function fetchAnimals() {
            try {
                setLoading(true);
                setError("");

                const params = new URLSearchParams();

                if (search.trim()) {
                    params.set("query", search.trim());
                }

                if (category !== "All") {
                    params.set("category", category);
                }

                const response = await fetch(
                    `/api/animals?${params.toString()}`,
                    {
                        signal: controller.signal,
                        cache: "no-store",
                    }
                );

                if (!response.ok) {
                    throw new Error("Failed to retrieve animals.");
                }

                const data = await response.json();

                if (!Array.isArray(data)) {
                    throw new Error("Invalid animal data.");
                }

                if (!controller.signal.aborted) {
                    setAnimals(data);
                }

            } catch {
                if (!controller.signal.aborted) {
                    setError(
                        "Unable to load animals. Please try again."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchAnimals();

        return () => controller.abort();

    }, [search, category, retry]);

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

                {/* Loading state */}
                {loading ? (

                    <div
                        role="status"
                        className="text-center py-20"
                    >

                        <div className="w-12 h-12 border-4 border-[#D5DCC4] border-t-[#65734B] rounded-full animate-spin mx-auto mb-5" />

                        <p className="text-[#65734B] text-lg">
                            Loading animals...
                        </p>

                    </div>

                ) : error ? (

                    /* Error state */
                    <div
                        role="alert"
                        className="text-center py-20 bg-white rounded-xl"
                    >

                        <h2 className="text-2xl font-bold mb-3">
                            Something went wrong
                        </h2>

                        <p className="text-red-600 mb-6">
                            {error}
                        </p>

                        <button
                            onClick={() => setRetry((value) => value + 1)}
                            className="bg-[#65734B] text-white px-6 py-3 rounded-lg hover:bg-[#53603D] transition"
                        >
                            Try Again
                        </button>

                    </div>

                ) : (

                    <>

                        {/* Results counter */}
                        <p className="text-gray-600 mb-6">
                            Showing {animals.length}{" "}
                            {animals.length === 1
                                ? "animal"
                                : "animals"}
                        </p>

                        {/* Animal cards */}
                        {animals.length > 0 ? (

                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

                                {animals.map((animal) => (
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

                    </>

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