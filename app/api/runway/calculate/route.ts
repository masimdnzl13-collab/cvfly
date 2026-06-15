import { NextRequest } from "next/server";
import { calculateRunway } from "@/lib/runway";
import { createServerSupabaseClient } from "@/lib/supabase-server";

export async function POST(request: NextRequest) {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    const { monthlyExpenses, savings, monthlyIncome } =
      (await request.json()) as {
        monthlyExpenses?: number;
        savings?: number;
        monthlyIncome?: number;
      };

    if (monthlyExpenses === undefined || savings === undefined) {
      return Response.json(
        { error: "Aylık gider ve birikim gerekli" },
        { status: 400 }
      );
    }

    const result = calculateRunway({
      monthlyExpenses,
      savings,
      monthlyIncome: monthlyIncome ?? 0,
    });

    if (user) {
      await supabase.from("runway_data").upsert({
        user_id: user.id,
        monthly_expenses: monthlyExpenses,
        savings,
        monthly_income: monthlyIncome ?? 0,
        updated_at: new Date().toISOString(),
      });
    }

    return Response.json(result);
  } catch (error) {
    console.error("Runway calculate error:", error);
    return Response.json({ error: "Hesaplama hatası" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const supabase = await createServerSupabaseClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json({ data: null });
    }

    const { data } = await supabase
      .from("runway_data")
      .select("*")
      .eq("user_id", user.id)
      .single();

    return Response.json({ data });
  } catch {
    return Response.json({ data: null });
  }
}
