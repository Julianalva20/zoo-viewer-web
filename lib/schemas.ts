
/*
File: schemas.ts
Author: Carl Andrew Ibarlin
Date: December 8, 2026

This file contains the validation schema for animal records.
It receives animal information from forms and API requests.
It uses Zod to validate fields based on the Supabase database.
Invalid information is rejected before reaching the database.
It exports a TypeScript type for valid animal information.
*/

import { z } from "zod";

// Animal validation schema
export const animalSchema = z.object({

    name: z.string()
        .trim()
        .min(1, "Animal name is required."),

    category: z.enum(["Mammals", "Birds", "Reptiles"]),

    habitat: z.string()
        .trim()
        .min(1, "Habitat is required."),

    diet: z.string()
        .trim()
        .min(1, "Diet is required."),

    conservation_status: z.string()
        .trim()
        .min(1)
        .default("Not listed"),

    image: z.string()
        .trim()
        .min(1, "Image path is required."),

    description: z.string()
        .trim()
        .min(1, "Description is required.")

});

// Type generated from the validation schema
export type AnimalInput = z.infer<typeof animalSchema>;
