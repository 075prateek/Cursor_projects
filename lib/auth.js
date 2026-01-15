import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../app/api/auth/[...nextauth]/route.js";
import { supabase } from "./supabaseClient.js";

export async function getSession() {
  try {
    const session = await getServerSession(authOptions);
    return session;
  } catch (error) {
    console.error("Error getting session:", error);
    return null;
  }
}

export async function requireAuth() {
  const session = await getSession();

  if (!session) {
    return NextResponse.json(
      {
        success: false,
        error: "Unauthorized. Please sign in to access this resource.",
      },
      { status: 401 }
    );
  }

  return null;
}

/**
 * Get user ID from session
 * Uses session.user.id directly (from NextAuth token.sub) which is the Google account ID
 * Also ensures the user exists in Supabase
 */
export async function getUserIdFromSession() {
  try {
    const session = await getSession();
    
    if (!session || !session.user?.email) {
      console.error("No session or email found");
      return null;
    }

    const userEmail = session.user.email;
    const userName = session.user.name;
    const userImage = session.user.image;
    
    // NextAuth stores the user ID in session.user.id (from token.sub)
    // This is the Google account ID - use this directly
    const sessionUserId = session.user.id;
    
    if (!sessionUserId) {
      console.error("No user ID in session. Session:", session);
      return null;
    }

    console.log("Using session user ID:", sessionUserId, "for email:", userEmail);

    // Verify user exists in Supabase, create if they don't
    let { data, error } = await supabase
      .from("users")
      .select("id, email")
      .eq("email", userEmail)
      .single();

    // If user doesn't exist, create them
    if (error && error.code === "PGRST116") {
      console.log("User not found in Supabase, creating...");
      
      const { data: newUser, error: createError } = await supabase
        .from("users")
        .insert({
          id: sessionUserId,
          email: userEmail,
          name: userName || null,
          image: userImage || null,
        })
        .select("id")
        .single();

      if (createError) {
        console.error("Error creating user in Supabase:", {
          message: createError.message,
          details: createError.details,
          hint: createError.hint,
          code: createError.code,
        });
        // Still return the session user ID even if Supabase insert fails
        // The user might exist but Supabase query failed
        return sessionUserId;
      }

      console.log("Created new user in Supabase with ID:", newUser?.id);
    } else if (error) {
      console.error("Error checking user in Supabase:", {
        message: error.message,
        details: error.details,
        hint: error.hint,
        code: error.code,
      });
      // Still return session user ID even if Supabase query fails
      return sessionUserId;
    } else {
      console.log("User exists in Supabase. ID:", data?.id || sessionUserId);
    }

    // Always return the session user ID - this is the source of truth
    // It matches what NextAuth uses and what's stored in the database
    return sessionUserId;
  } catch (error) {
    console.error("Error getting user ID from session:", error);
    return null;
  }
}
