import { getServerSession } from "next-auth";
import { NextResponse } from "next/server";
import { authOptions } from "../app/api/auth/[...nextauth]/route.js";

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
