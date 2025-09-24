import axios from "axios";
import { NextResponse } from "next/server";

export async function GET(request) {
  const authHeader = request.headers.get("Authorization");
  const accessToken = authHeader?.replace("Bearer ", "");

  if (!accessToken) {
    return NextResponse.json(
      { error: "No access token provided." },
      { status: 401 }
    );
  }

  const { data, error } = await axios.get(
    "https://asuna-api-sigma.vercel.app/api/v0/auth/me",
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );

  if (error) {
    return NextResponse.json(
      { error: "Something went wrong." },
      { status: 500 }
    );
  }

  return NextResponse.json({ data }, { status: 200 });
}
