import { NextRequest } from "next/server";
import { generateMotivationMessage } from "@/lib/claude";

export async function POST(request: NextRequest) {
  try {
    const { weeksSearching, totalApplications, rejections } =
      (await request.json()) as {
        weeksSearching?: number;
        totalApplications?: number;
        rejections?: number;
      };

    const message = await generateMotivationMessage(
      weeksSearching ?? 1,
      totalApplications ?? 0,
      rejections ?? 0
    );

    return Response.json({ message });
  } catch (error) {
    console.error("Motivation message error:", error);
    return Response.json({ message: "" }, { status: 200 });
  }
}
