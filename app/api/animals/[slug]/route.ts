
/*
File: route.ts
Author: Carl Andrew Ibarlin
Date: December 8, 2026

This file handles API requests for an individual animal.
It receives the animal ID from the URL.
It validates the ID and searches for the matching animal.
An error message is returned if the animal cannot be found.
If successful, it returns the animal information in JSON format.
*/

import { NextResponse } from "next/server";
import { animals } from "@/data/animals";

// GET - Retrieve an individual animal by ID
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {

    // Retrieve the animal ID
    const { id } = await params;
    const animalId = Number(id);

    // Validate the ID
    if (!Number.isSafeInteger(animalId) || animalId <= 0) {
        return NextResponse.json(
            { error: "Invalid animal ID." },
            { status: 400 }
        );
    }

    // Find the matching animal
    const animal = animals.find(
        (animal) => animal.id === animalId
    );

    // Handle missing animals
    if (!animal) {
        return NextResponse.json(
            { error: "Animal not found." },
            { status: 404 }
        );
    }

    // Return the animal information
    return NextResponse.json(animal, { status: 200 });
}
