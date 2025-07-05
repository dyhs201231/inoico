import axios from "axios";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    const geniusResponse = await axios.get(
      `${process.env.NEXT_PUBLIC_GENIUS_API_URL!}/search?q=${query}`,
      {
        headers: {
          Authorization: `Bearer ${process.env.NEXT_PUBLIC_GENIUS_API_KEY!}`,
        },
      }
    );

    const filteredResponse = geniusResponse.data.response.hits.filter(
      (song: any) =>
        !song.result.title.includes("(Romanized)") &&
        !song.result.title.includes("(English Translation)")
    );

    if (filteredResponse.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "검색 결과가 없습니다.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(filteredResponse, {
      status: 200,
    });
  } catch (error) {
    console.error("Search API 에러:", error);

    return NextResponse.json(
      {
        success: false,
        message: "서버 에러가 발생했습니다.",
        error,
      },
      { status: 500 }
    );
  }
}
