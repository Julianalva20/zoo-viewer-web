
/*
File: route.ts
Author: Carl Andrew Ibarlin
Date: December 8, 2026

This file handles GET, PUT and DELETE requests for individual animals.
It receives an animal ID and optional animal information from requests.
It retrieves, updates and deletes animal records using Supabase.
It validates animal IDs, animal information and administrator permissions.
It returns animal records or appropriate error messages in JSON format.
*/

import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { animalSchema } from "@/lib/schemas";
import { requireAdmin } from "@/lib/auth";

// GET - Retrieve an individual animal
export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {

    // Retrieve and validate the animal ID
    const { id } = await params;
    const animalId = Number(id);

    if (!Number.isSafeInteger(animalId) || animalId <= 0) {
        return NextResponse.json(
            { error: "Invalid animal ID." },
            { status: 400 }
        );
    }

    // Retrieve the animal from Supabase
    const { data, error } = await supabase
        .from("animals")
        .select("*")
        .eq("id", animalId)
        .maybeSingle();

    // Handle database errors
    if (error) {
        return NextResponse.json(
            { error: "Failed to retrieve animal." },
            { status: 500 }
        );
    }

    // Check if the animal exists
    if (!data) {
        return NextResponse.json(
            { error: "Animal not found." },
            { status: 404 }
        );
    }

    return NextResponse.json(data, { status: 200 });
}

// PUT - Update an existing animal
export async function PUT(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {

    // Verify administrator permissions
    const auth = await requireAdmin(request);

    if (auth.response) {
        return auth.response;
    }

    // Retrieve and validate the animal ID
    const { id } = await params;
    const animalId = Number(id);

    if (!Number.isSafeInteger(animalId) || animalId <= 0) {
        return NextResponse.json(
            { error: "Invalid animal ID." },
            { status: 400 }
        );
    }

    // Read the request body
    let body;

    try {
        body = await request.json();
    } catch {
        return NextResponse.json(
            { error: "Invalid JSON request." },
            { status: 400 }
        );
    }

    // Validate the updated animal information
    const result = animalSchema.safeParse(body);

    if (!result.success) {
        return NextResponse.json(
            {
                error: "Invalid animal information.",
                details: result.error.issues
            },
            { status: 400 }
        );
    }

    // Update the animal in Supabase
    const { data, error } = await auth.client
        .from("animals")
        .update(result.data)
        .eq("id", animalId)
        .select()
        .maybeSingle();

    // Handle database errors
    if (error) {

        if (error.code === "23505") {
            return NextResponse.json(
                { error: "An animal with this name already exists." },
                { status: 409 }
            );
        }

        if (error.code === "42501") {
            return NextResponse.json(
                { error: "Permission denied." },
                { status: 403 }
            );
        }

        return NextResponse.json(
            { error: "Failed to update animal." },
            { status: 500 }
        );
    }

    // Check if the animal exists
    if (!data) {
        return NextResponse.json(
            { error: "Animal not found." },
            { status: 404 }
        );
    }

    return NextResponse.json(data, { status: 200 });
}

// DELETE - Remove an existing animal
export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {

    // Verify administrator permissions
    const auth = await requireAdmin(request);

    if (auth.response) {
        return auth.response;
    }

    // Retrieve and validate the animal ID
    const { id } = await params;
    const animalId = Number(id);

    if (!Number.isSafeInteger(animalId) || animalId <= 0) {
        return NextResponse.json(
            { error: "Invalid animal ID." },
            { status: 400 }
        );
    }

    // Delete the animal from Supabase
    const { data, error } = await auth.client
        .from("animals")
        .delete()
        .eq("id", animalId)
        .select("id")
        .maybeSingle();

    // Handle database errors
    if (error) {

        if (error.code === "42501") {
            return NextResponse.json(
                { error: "Permission denied." },
                { status: 403 }
            );
        }

        return NextResponse.json(
            { error: "Failed to delete animal." },
            { status: 500 }
        );
    }

    // Check if the animal exists
    if (!data) {
        return NextResponse.json(
            { error: "Animal not found." },
            { status: 404 }
        );
    }

    return NextResponse.json(
        { message: "Animal deleted successfully." },
        { status: 200 }
    );
}
