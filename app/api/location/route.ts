import { NextRequest, NextResponse } from "next/server";
import { ApiError, opencageApi } from "../api";

export async function GET(req: NextRequest) {
  try {
    const latitude = req.nextUrl.searchParams.get("lat");
    const longitude = req.nextUrl.searchParams.get("lng");

    if (!latitude || !longitude) {
      return NextResponse.json(
        { error: "Missing required parameters: lat, lng" },
        { status: 400 }
      );
    }

    const res = await opencageApi.get("", {
      params: {
        q: `${latitude}+${longitude}`,
      },
    });

    return NextResponse.json(res.data);
  } catch (err) {
    const error = err as ApiError;
    return NextResponse.json(
      {
        error: error.response?.data.error ?? error.message,
      },
      {
        status: error.status,
      }
    );
  }
}
