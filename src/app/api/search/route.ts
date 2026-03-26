import { NextRequest, NextResponse } from "next/server";
import { getSpotifySearchResults } from "@/app/lib/spotify";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q")?.trim();

    if (!query) {
      return NextResponse.json(
        {
          success: false,
          message: "검색어가 비어 있습니다.",
        },
        { status: 400 }
      );
    }

    const searchResults = await getSpotifySearchResults(query);

    if (searchResults.length === 0) {
      return NextResponse.json(
        {
          success: false,
          message: "검색 결과가 없습니다.",
        },
        { status: 404 }
      );
    }

    return NextResponse.json(searchResults, {
      status: 200,
    });
  } catch (error) {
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
