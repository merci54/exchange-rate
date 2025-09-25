import { NextRequest, NextResponse } from "next/server";
import { ApiError, exchangeApi } from "../api";

export async function GET(req: NextRequest) {
  try {
    const base = req.nextUrl.searchParams.get("base");

    if (!base || base.trim() === "") {
      return NextResponse.json(
        { rates: {}, base: "", date: new Date().toISOString().split("T")[0] },
        { status: 200 }
      );
    }

    const response = await exchangeApi.get("/latest", {
      params: {
        base,
        symbols: "",
      },
    });

    return NextResponse.json(response.data);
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
