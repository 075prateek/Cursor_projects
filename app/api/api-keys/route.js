import { NextResponse } from "next/server";
import { requireAuth, getUserIdFromSession } from "../../../lib/auth.js";
import { supabase } from "../../../lib/supabaseClient.js";

const DEFAULT_DESCRIPTION = "No description provided";

function generateApiKeyId() {
  return `key_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
}

function normalizeDescription(description) {
  return description?.trim() || DEFAULT_DESCRIPTION;
}

function formatApiKeyData(row) {
  return {
    id: row.id,
    name: row.name,
    description: normalizeDescription(row.description),
    key: row.key_value,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export async function GET(request) {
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
    const { data, error } = await supabase
      .from("api_keys")
      .select("*")
      .eq("user_id", userId)
      .order("created_at", { ascending: false });

    if (error) {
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

    const formattedData = data.map((row) => formatApiKeyData(row));

    return NextResponse.json(
      {
        success: true,
        data: formattedData,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Error in GET /api/api-keys:", error);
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

    const id = generateApiKeyId();
    const finalDescription = normalizeDescription(description);

    console.log("Creating API key with data:", {
      id,
      name,
      description: finalDescription,
      user_id: userId,
      key_length: key?.length,
    });

    // First, verify the user exists in Supabase
    const { data: userCheck, error: userError } = await supabase
      .from("users")
      .select("id")
      .eq("id", userId)
      .single();

    if (userError || !userCheck) {
      console.error("User verification failed:", {
        userId,
        userError: userError?.message,
        userCheck,
      });
      return NextResponse.json(
        {
          success: false,
          error: "User not found. Please sign in again.",
          message: "User validation failed",
        },
        { status: 401 }
      );
    }

    console.log("User verified. Proceeding with API key creation...");

    // Insert the API key
    const { data: insertData, error: insertError } = await supabase
      .from("api_keys")
      .insert({
        id,
        name,
        description: finalDescription,
        key_value: key,
        user_id: userId,
      })
      .select()
      .single();

    console.log("Insert result:", { 
      hasData: !!insertData, 
      dataType: typeof insertData,
      error: insertError?.message,
      insertDataKeys: insertData ? Object.keys(insertData) : null,
    });

    // If insert succeeded but no data returned, fetch it
    let data = insertData;
    let error = insertError;

    if (!error && !data) {
      console.log("Insert succeeded but no data returned. Fetching created key...");
      const { data: fetchedData, error: fetchError } = await supabase
        .from("api_keys")
        .select("*")
        .eq("id", id)
        .single();
      
      if (fetchError) {
        console.error("Error fetching created API key:", fetchError);
        error = fetchError;
      } else {
        data = fetchedData;
        console.log("Successfully fetched created API key");
      }
    }

    if (error) {
      console.error("Error creating API key:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
        fullError: JSON.stringify(error, null, 2),
      });
      
      // Error code 1023 usually means constraint violation or invalid parameter
      // Check if it's a foreign key constraint issue
      if (error.message?.includes("1023") || error.message?.includes("foreign key")) {
        console.error("Possible foreign key constraint violation. User ID:", userId);
        console.error("Verifying user exists in Supabase...");
        
        // Verify user exists
        const { data: userCheck, error: userError } = await supabase
          .from("users")
          .select("id")
          .eq("id", userId)
          .single();
        
        if (userError || !userCheck) {
          console.error("User does not exist in Supabase with ID:", userId);
          return NextResponse.json(
            {
              success: false,
              error: "User not found in database. Please sign in again.",
              message: "User validation failed",
            },
            { status: 401 }
          );
        }
        
        console.log("User exists. The error might be due to table structure.");
      }
      
      return NextResponse.json(
        {
          success: false,
          error: "Failed to create API key",
          message: error.message,
          details: error.details,
          hint: error.hint || "Make sure the api_keys table has the user_id column. Run the migration SQL if needed.",
        },
        { status: 500 }
      );
    }

    if (!data) {
      console.error("API key insert succeeded but no data could be retrieved");
      return NextResponse.json(
        {
          success: false,
          error: "API key created but could not be retrieved",
          message: "Please try again or refresh the page",
        },
        { status: 500 }
      );
    }

    console.log("API key created successfully:", data?.id);

    return NextResponse.json(
      {
        success: true,
        data: formatApiKeyData(data),
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error in POST /api/api-keys:", error);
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
