import { NextRequest, NextResponse } from "next/server";
import { ApiError, exchangeApi } from "../api";

export async function GET(req: NextRequest) {
  try {
    const amount = req.nextUrl.searchParams.get("amount");
    const to = req.nextUrl.searchParams.get("to");
    const from = req.nextUrl.searchParams.get("from");

    if (!amount || !from || !to) {
      return NextResponse.json(
        { error: "Missing required parameters: amount, from, to" },
        { status: 400 }
      );
    }

    const res = await exchangeApi.get("/convert", {
      params: {
        amount,
        from,
        to,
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
