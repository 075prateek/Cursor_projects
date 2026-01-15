import { query } from "../../../lib/db.js";
import { NextResponse } from "next/server";
import { requireAuth } from "../../../lib/auth.js";

export async function POST(request) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const body = await request.json();
    const { apiKey } = body;

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error: "API key is required",
        },
        { status: 400 }
      );
    }

    const result = await query(
      "SELECT id, name, key_value FROM api_keys WHERE key_value = $1",
      [apiKey]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: "Invalid API key",
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        valid: true,
        data: {
          id: result.rows[0].id,
          name: result.rows[0].name,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error validating API key:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to validate API key",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
