import { NextResponse } from "next/server";
import { requireAuth, getUserIdFromSession } from "../../../../lib/auth.js";
import { supabase } from "../../../../lib/supabaseClient.js";

const DEFAULT_DESCRIPTION = "No description provided";

function normalizeDescription(description) {
  return description?.trim() || DEFAULT_DESCRIPTION;
}

function formatApiKeyData(row) {
  return {
    id: row.id,
    name: row.name,
    description: normalizeDescription(row.description),
    key: row.key_value,
    usage: row.usage ?? 0,
    rateLimit: row.rate_limit ?? 100,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(request, { params }) {
  const authError = await requireAuth();
  if (authError) return authError;

  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to identify user",
      },
      { status: 401 }
    );
  }

  try {
    const { id } = params;

    const { data, error } = await supabase
      .from("api_keys")
      .select("*")
      .eq("id", id)
      .eq("user_id", userId)
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json(
          {
            success: false,
            error: "API key not found",
          },
          { status: 404 }
        );
      }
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

    return NextResponse.json(
      {
        success: true,
        data: formatApiKeyData(data),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in GET /api/api-keys/[id]:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process request",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function PUT(request, { params }) {
  const authError = await requireAuth();
  if (authError) return authError;

  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to identify user",
      },
      { status: 401 }
    );
  }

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

    const finalDescription = normalizeDescription(description);

    const { data, error } = await supabase
      .from("api_keys")
      .update({
        name,
        description: finalDescription,
        key_value: key,
      })
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json(
          {
            success: false,
            error: "API key not found",
          },
          { status: 404 }
        );
      }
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

    return NextResponse.json(
      {
        success: true,
        data: formatApiKeyData(data),
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in PUT /api/api-keys/[id]:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process request",
        message: error.message,
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request, { params }) {
  const authError = await requireAuth();
  if (authError) return authError;

  const userId = await getUserIdFromSession();
  if (!userId) {
    return NextResponse.json(
      {
        success: false,
        error: "Unable to identify user",
      },
      { status: 401 }
    );
  }

  try {
    const { id } = params;

    const { data, error } = await supabase
      .from("api_keys")
      .delete()
      .eq("id", id)
      .eq("user_id", userId)
      .select()
      .single();

    if (error) {
      if (error.code === "PGRST116") {
        return NextResponse.json(
          {
            success: false,
            error: "API key not found",
          },
          { status: 404 }
        );
      }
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

    return NextResponse.json(
      {
        success: true,
        message: "API key deleted successfully",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in DELETE /api/api-keys/[id]:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to process request",
        message: error.message,
      },
      { status: 500 }
    );
  }
}
