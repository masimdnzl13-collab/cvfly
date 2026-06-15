import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export async function createServerSupabaseClient() {
  const cookieStore = await cookies();
  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {}
        },
      },
    }
  );
}

export async function createServiceSupabaseClient() {
  const { createClient: createSupabaseClient } = await import(
    "@supabase/supabase-js"
  );
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { auth: { autoRefreshToken: false, persistSession: false } }
  );
}

export type Database = {
  public: {
    Tables: {
      analyses: {
        Row: {
          id: string;
          user_id: string;
          cv_text: string | null;
          job_url: string | null;
          job_text: string | null;
          ats_score: number | null;
          missing_keywords: string[] | null;
          format_issues: string[] | null;
          strong_points: string[] | null;
          optimized_cv: string | null;
          cover_letter: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["analyses"]["Row"], "id" | "created_at">;
      };
      user_plans: {
        Row: {
          user_id: string;
          plan: "free" | "plus" | "pro";
          analyses_this_week: number;
          week_reset_at: string;
          updated_at: string;
        };
        Insert: Partial<Database["public"]["Tables"]["user_plans"]["Row"]>;
      };
      applications: {
        Row: {
          id: string;
          user_id: string;
          company: string;
          position: string;
          job_url: string | null;
          stage: "saved" | "applied" | "interview" | "offer" | "rejected";
          applied_at: string | null;
          follow_up_at: string | null;
          notes: string | null;
          salary_expectation: number | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["applications"]["Row"], "id" | "created_at">;
      };
      burnout_logs: {
        Row: {
          id: string;
          user_id: string;
          mood_score: number | null;
          journal_text: string | null;
          applications_today: number;
          rejections_today: number;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["burnout_logs"]["Row"], "id" | "created_at">;
      };
      runway_data: {
        Row: {
          user_id: string;
          monthly_expenses: number;
          savings: number;
          monthly_income: number;
          updated_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["runway_data"]["Row"], "updated_at">;
      };
      agent_configs: {
        Row: {
          id: string;
          user_id: string;
          keywords: string[];
          location: string;
          is_active: boolean;
          last_run_at: string | null;
          created_at: string;
        };
        Insert: Omit<Database["public"]["Tables"]["agent_configs"]["Row"], "id" | "created_at">;
      };
      agent_results: {
        Row: {
          id: string;
          user_id: string;
          config_id: string;
          title: string | null;
          company: string | null;
          location: string | null;
          url: string | null;
          snippet: string | null;
          found_at: string;
          is_read: boolean;
        };
        Insert: Omit<Database["public"]["Tables"]["agent_results"]["Row"], "id" | "found_at">;
      };
    };
  };
};
