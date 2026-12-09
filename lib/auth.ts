
/*
File: auth.ts
Author: Carl Andrew Ibarlin
Date: December 8, 2026

This file handles administrator authorization for API requests.
It receives the authorization header from the request.
It verifies the user's access token using Supabase.
It checks the admins table to determine the user's permissions.
It returns an authenticated client or an appropriate error.
*/

import { supabaseAs } from "@/lib/supabase";
import { NextResponse } from "next/server";

// Verify administrator permissions
export async function requireAdmin(request: Request) {

    const authHeader = request.headers.get("Authorization");

    // Check for an access token
    if (!authHeader?.startsWith("Bearer ")) {
        return {
            response: NextResponse.json(
                { error: "Authentication required." },
                { status: 401 }
            )
        };
    }

    const token = authHeader.substring(7);
    const client = supabaseAs(authHeader);

    // Verify the logged-in user
    const { data: { user }, error: authError } =
        await client.auth.getUser(token);

    if (authError || !user) {
        return {
            response: NextResponse.json(
                { error: "Invalid or expired session." },
                { status: 401 }
            )
        };
    }

    // Check the admins table
    const { data: admin, error } = await client
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

    // Handle database errors
    if (error) {
        return {
            response: NextResponse.json(
                { error: "Failed to verify permissions." },
                { status: 500 }
            )
        };
    }

    // Reject regular users
    if (!admin) {
        return {
            response: NextResponse.json(
                { error: "Administrator access required." },
                { status: 403 }
            )
        };
    }

    return { client };
}
