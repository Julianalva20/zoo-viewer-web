/*
 * Author: Julian Knight-Alvarez
 * Date: December 7, 2026
 * Description:
 * This page displays detailed information about an individual animal.
 * The animal ID is retrieved through Next.js dynamic routing.
 * Animal records are retrieved asynchronously from the REST API.
 * React hooks manage loading, error, and animal data states.
 * Tailwind CSS provides responsive styling.
 */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// Animal data structure
type Animal = {
    id: number;
    name: string;
    category: string;
    habitat: string;
    diet: string;
    conservation_status: string;
    image: string;
    description: string;
};

export default function AnimalDetails() {
    const { id } = useParams<{ id: string }>();

    const [animal, setAnimal] = useState<Animal | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retry, setRetry] = useState(0);

    // Retrieve individual animal from the REST API
    useEffect(() => {
        const controller = new AbortController();

        async function fetchAnimal() {
            try {
                setLoading(true);
                setError("");
                setAnimal(null);

                const response = await fetch(
                    `/api/animals/${encodeURIComponent(id)}`,
                    {
                        signal: controller.signal,
                        cache: "no-store",
                    }
                );

                if (response.status === 404) {
                    throw new Error("Animal not found.");
                }

                if (!response.ok) {
                    throw new Error("Unable to retrieve animal details.");
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setAnimal(data);
                }

            } catch (err) {
                if (!controller.signal.aborted) {
                    setError(
                        err instanceof Error
                            ? err.message
                            : "Something went wrong."
                    );
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchAnimal();

        return () => controller.abort();

    }, [id, retry]);

    // Loading state
    if (loading) {
        return (
            <div
                role="status"
                className="text-center py-24"
            >
                <div className="w-12 h-12 border-4 border-[#D5DCC4] border-t-[#65734B] rounded-full animate-spin mx-auto mb-5" />

                <p className="text-[#65734B] text-lg">
                    Loading animal details...
                </p>
            </div>
        );
    }

    // Error and not-found state
    if (error || !animal) {
        return (
            <div
                role="alert"
                className="text-center py-24 px-6"
            >
                <h1 className="text-3xl font-bold mb-4">
                    {error || "Animal not found."}
                </h1>

                <p className="text-gray-600 mb-8">
                    Please try again or return to the animal directory.
                </p>

                <div className="flex flex-wrap justify-center gap-4">

                    <button
                        onClick={() => setRetry((value) => value + 1)}
                        className="bg-[#65734B] text-white px-6 py-3 rounded-lg hover:bg-[#53603D] transition"
                    >
                        Try Again
                    </button>

                    <Link
                        href="/animals"
                        className="bg-[#D5DCC4] text-[#35412B] px-6 py-3 rounded-lg"
                    >
                        Back to Animals
                    </Link>

                </div>
            </div>
        );
    }

    return (
        <section className="max-w-7xl mx-auto px-6 py-12">

            {/* Back button */}
            <Link
                href="/animals"
                className="inline-block mb-8 font-semibold text-[#65734B] hover:underline"
            >
                ← Back to Animals
            </Link>

            {/* Animal details container */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white rounded-2xl overflow-hidden shadow-lg">

                {/* Animal image */}
                <div className="relative min-h-[350px] lg:min-h-[550px]">

                    <Image
                        src={animal.image}
                        alt={animal.name}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                        priority
                    />

                </div>

                {/* Animal information */}
                <div className="p-8 lg:p-12">

                    <span className="inline-block bg-[#D5DCC4] text-[#35412B] px-4 py-2 rounded-full text-sm font-semibold">
                        {animal.category}
                    </span>

                    <h1 className="text-4xl md:text-5xl font-bold mt-5 mb-6">
                        {animal.name}
                    </h1>

                    <p className="text-gray-600 text-lg leading-relaxed mb-8">
                        {animal.description}
                    </p>

                    <h2 className="text-2xl font-bold mb-5">
                        Animal Information
                    </h2>

                    {/* Habitat information */}
                    <div className="bg-[#F8F7F0] rounded-xl p-5 mb-4">

                        <h3 className="font-semibold text-[#65734B] mb-2">
                            Habitat
                        </h3>

                        <p className="text-lg">
                            {animal.habitat}
                        </p>

                    </div>

                    {/* Diet information */}
                    <div className="bg-[#F8F7F0] rounded-xl p-5 mb-4">

                        <h3 className="font-semibold text-[#65734B] mb-2">
                            Diet
                        </h3>

                        <p className="text-lg">
                            {animal.diet}
                        </p>

                    </div>

                    {/* Category information */}
                    <div className="bg-[#F8F7F0] rounded-xl p-5 mb-4">

                        <h3 className="font-semibold text-[#65734B] mb-2">
                            Category
                        </h3>

                        <p className="text-lg">
                            {animal.category}
                        </p>

                    </div>

                    {/* Conservation status */}
                    <div className="bg-[#F8F7F0] rounded-xl p-5">

                        <h3 className="font-semibold text-[#65734B] mb-2">
                            Conservation Status
                        </h3>

                        <p className="text-lg">
                            {animal.conservation_status || "Not listed"}
                        </p>

                    </div>

                </div>

            </div>

        </section>
    );
}