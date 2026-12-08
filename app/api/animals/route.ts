
/*
File: route.ts
Author: Carl Andrew Ibarlin
Date: December 8, 2026

This file handles GET and POST requests for animal records.
It receives search parameters and animal information.
It retrieves and inserts records using Supabase.
It validates animal information and administrator permissions.
It returns animal records or error messages in JSON format.
*/

import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { animalSchema } from "@/lib/schemas";
import { requireAdmin } from "@/lib/auth";

// GET - Retrieve all animals
export async function GET(request: NextRequest) {

    const searchParams = request.nextUrl.searchParams;

    const query = searchParams.get("query") ?? "";
    const habitat = searchParams.get("habitat") ?? "";
    const category = searchParams.get("category") ?? "";

    // Create the database query
    let animalQuery = supabase
        .from("animals")
        .select("*")
        .order("id", { ascending: true });

    // Apply search and filters
    if (query) {
        animalQuery = animalQuery.ilike("name", `%${query}%`);
    }

    if (habitat) {
        animalQuery = animalQuery.ilike("habitat", `%${habitat}%`);
    }

    if (category) {
        animalQuery = animalQuery.ilike("category", `%${category}%`);
    }

    // Execute the query
    const { data, error } = await animalQuery;

    if (error) {
        console.error("Database error:", error.message);

        return NextResponse.json(
            { error: "Failed to retrieve animals." },
            { status: 500 }
        );
    }

    return NextResponse.json(data, { status: 200 });
}

// POST - Add a new animal
export async function POST(request: NextRequest) {

    // Verify administrator permissions
    const auth = await requireAdmin(request);

    if (auth.response) {
        return auth.response;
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

    // Validate animal information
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

    // Insert the animal into Supabase
    const { data, error } = await auth.client
        .from("animals")
        .insert(result.data)
        .select()
        .single();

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

        console.error("Database error:", error.message);

        return NextResponse.json(
            { error: "Failed to add animal." },
            { status: 500 }
        );
    }

    return NextResponse.json(data, { status: 201 });
}
