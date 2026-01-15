import { query } from "../../../../lib/db.js";
import { NextResponse } from "next/server";
import { requireAuth } from "../../../../lib/auth.js";

export async function GET(request, { params }) {
  const authError = await requireAuth();
  if (authError) return authError;
  try {
    const { id } = params;

    const result = await query(
      "SELECT id, name, description, key_value as key, created_at as \"createdAt\", updated_at as \"updatedAt\" FROM api_keys WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "API key not found",
        },
        { status: 404 }
      );
    }

    const defaultDescription = "No description provided";
    const data = {
      ...result.rows[0],
      description: result.rows[0].description?.trim() || defaultDescription,
    };

    return NextResponse.json(
      {
        success: true,
        data: data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error fetching API key:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to fetch API key",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const { id } = params;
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

    const defaultDescription = "No description provided";
    const finalDescription = description?.trim() || defaultDescription;

    const result = await query(
      "UPDATE api_keys SET name = $1, description = $2, key_value = $3 WHERE id = $4 RETURNING id, name, description, key_value as key, created_at as \"createdAt\", updated_at as \"updatedAt\"",
      [name, finalDescription, key, id]
    );

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "API key not found",
        },
        { status: 404 }
      );
    }

    const data = {
      ...result.rows[0],
      description: result.rows[0].description || defaultDescription,
    };

    return NextResponse.json(
      {
        success: true,
        data: data,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error updating API key:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to update API key",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAuth();
  if (authError) return authError;

  try {
    const { id } = params;

    const result = await query("DELETE FROM api_keys WHERE id = $1 RETURNING id", [
      id,
    ]);

    if (result.rows.length === 0) {
      return NextResponse.json(
        {
          success: false,
          error: "API key not found",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: "API key deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error deleting API key:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to delete API key",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
