import { NextResponse } from "next/server";
import { analyzeTypography } from "@/lib/analyzer";

export async function POST(request: Request) {
  try {
    const formData = await request.formData();

    const file = formData.get("image") as File;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          message: "No image uploaded.",
        },
        {
          status: 400,
        },
      );
    }

    const result = await analyzeTypography(file);

    return NextResponse.json({
      success: true,
      ...result,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Analysis failed.",
      },
      {
        status: 500,
      },
    );
  }
}
