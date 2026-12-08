
/*
File: route.ts
Author: Carl Andrew Ibarlin
Date: December 8, 2026

This file handles API requests for animal records.
It receives optional search and filter parameters from the URL.
It retrieves animals and filters them based on the parameters.
It uses asynchronous request handling.
It returns the matching animal records in JSON format.
*/

import { NextRequest, NextResponse } from "next/server";
import { animals } from "@/data/animals";

// GET - Retrieve all animals or filtered animals
export async function GET(request: NextRequest) {

    // Retrieve search and filter parameters
    const searchParams = request.nextUrl.searchParams;

    const query = searchParams.get("query")?.toLowerCase() ?? "";
    const habitat = searchParams.get("habitat")?.toLowerCase() ?? "";
    const category = searchParams.get("category")?.toLowerCase() ?? "";

    // Filter animal records
    const filteredAnimals = animals.filter((animal) => {

        const matchesQuery =
            animal.name.toLowerCase().includes(query);

        const matchesHabitat =
            animal.habitat.toLowerCase().includes(habitat);

        const matchesCategory =
            animal.category.toLowerCase().includes(category);

        return matchesQuery && matchesHabitat && matchesCategory;
    });

    // Return matching animals as JSON
    return NextResponse.json(filteredAnimals, { status: 200 });
}
