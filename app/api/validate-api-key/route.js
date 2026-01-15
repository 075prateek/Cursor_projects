import { NextResponse } from "next/server";
import { requireAuth } from "../../../lib/auth.js";
import { supabase } from "../../../lib/supabaseClient.js";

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

    const { data, error } = await supabase
      .from("api_keys")
      .select("id, name, key_value")
      .eq("key_value", apiKey)
      .single();

    if (error || !data) {
      if (error?.code === "PGRST116") {
        return NextResponse.json(
          {
            success: false,
            valid: false,
            error: "Invalid API key",
          },
          { status: 200 }
        );
      }
      console.error("Error validating API key:", error);
      return NextResponse.json(
        {
          success: false,
          valid: false,
          error: "Failed to validate API key",
          message: error?.message,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        valid: true,
        data: {
          id: data.id,
          name: data.name,
        },
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in POST /api/validate-api-key:", error);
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
