import { NextResponse } from "next/server";
import { TokenService } from "@/services/tokenService";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { refreshToken } = body;

    if (!refreshToken) {
      return NextResponse.json(
        { error: "Refresh token is required" },
        { status: 400 }
      );
    }

    // Verify the refresh token matches what's stored
    const storedRefreshToken = TokenService.getRefreshToken();
    if (!storedRefreshToken || storedRefreshToken !== refreshToken) {
      return NextResponse.json(
        { error: "Invalid refresh token" },
        { status: 401 }
      );
    }

    // In a production app, you would verify the refresh token against your
    // backend/auth service (e.g., JWT verification). For this implementation,
    // we trust the client-side refresh token that was stored during sign-in.

    // Generate a new short-lived access token
    const newAccessToken = `access-token-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 15)}`;

    // Optionally rotate the refresh token for security
    const newRefreshToken = `refresh-token-${Date.now()}-${Math.random()
      .toString(36)
      .substring(2, 15)}`;
    TokenService.setRefreshToken(newRefreshToken, 30);

    return NextResponse.json({
      accessToken: newAccessToken,
      refreshToken: newRefreshToken,
    });
  } catch (error) {
    console.error("Error refreshing token:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}