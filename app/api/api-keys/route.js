import { query } from "../../../lib/db.js";
import { NextResponse } from "next/server";
import { requireAuth } from "../../../lib/auth.js";

export async function GET(request) {
  const authError = await requireAuth();
  if (authError) return authError;
  try {
    const result = await query(
      "SELECT id, name, description, key_value as key, created_at as \"createdAt\", updated_at as \"updatedAt\" FROM api_keys ORDER BY created_at DESC"
    );

    const defaultDescription = "No description provided";
    const data = result.rows.map((row) => ({
      ...row,
      description: row.description?.trim() || defaultDescription,
    }));

    return NextResponse.json(
      {
        success: true,
        data: data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching API keys:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch API keys",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const body = await request.json();
    const { name, description, key } = body;

    if (!name || !key) {
      return NextResponse.json(
        {
          success: false,
          error: "Name and key are required",
        },
        { status: 400 }
      );
    }

    const id = `key_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
    const defaultDescription = "No description provided";
    const finalDescription = description?.trim() || defaultDescription;

    const result = await query(
      "INSERT INTO api_keys (id, name, description, key_value) VALUES ($1, $2, $3, $4) RETURNING id, name, description, key_value as key, created_at as \"createdAt\", updated_at as \"updatedAt\"",
      [id, name, finalDescription, key]
    );

    const data = {
      ...result.rows[0],
      description: result.rows[0].description || defaultDescription,
    };

    return NextResponse.json(
      {
        success: true,
        data: data,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating API key:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to create API key",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
