-- CVFly Database Schema

-- Analizler
CREATE TABLE analyses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  cv_text TEXT,
  job_url TEXT,
  job_text TEXT,
  ats_score INTEGER,
  missing_keywords TEXT[],
  format_issues TEXT[],
  strong_points TEXT[],
  optimized_cv TEXT,
  cover_letter TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE analyses ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own analyses" ON analyses FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can insert own analyses" ON analyses FOR INSERT WITH CHECK (auth.uid() = user_id);

-- Kullanıcı planları ve limitler
CREATE TABLE user_plans (
  user_id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  plan TEXT DEFAULT 'free',
  analyses_this_week INTEGER DEFAULT 0,
  week_reset_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE user_plans ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can view own plan" ON user_plans FOR SELECT USING (auth.uid() = user_id);
CREATE POLICY "Users can update own plan" ON user_plans FOR UPDATE USING (auth.uid() = user_id);

-- Başvuru Kanban
CREATE TABLE applications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  company TEXT NOT NULL,
  position TEXT NOT NULL,
  job_url TEXT,
  stage TEXT DEFAULT 'saved',
  applied_at TIMESTAMP WITH TIME ZONE,
  follow_up_at TIMESTAMP WITH TIME ZONE,
  notes TEXT,
  salary_expectation INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE applications ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own applications" ON applications FOR ALL USING (auth.uid() = user_id);

-- Burnout takibi
CREATE TABLE burnout_logs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  mood_score INTEGER CHECK (mood_score >= 1 AND mood_score <= 10),
  journal_text TEXT,
  applications_today INTEGER DEFAULT 0,
  rejections_today INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE burnout_logs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own burnout logs" ON burnout_logs FOR ALL USING (auth.uid() = user_id);

-- Finansal Runway
CREATE TABLE runway_data (
  user_id UUID REFERENCES auth.users ON DELETE CASCADE PRIMARY KEY,
  monthly_expenses INTEGER NOT NULL DEFAULT 0,
  savings INTEGER NOT NULL DEFAULT 0,
  monthly_income INTEGER DEFAULT 0,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE runway_data ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own runway data" ON runway_data FOR ALL USING (auth.uid() = user_id);

-- İlan Arama Ajanı - Konfigürasyonlar
CREATE TABLE agent_configs (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  keywords TEXT[] NOT NULL DEFAULT '{}',
  location TEXT DEFAULT 'Türkiye',
  is_active BOOLEAN DEFAULT true,
  last_run_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT now()
);

ALTER TABLE agent_configs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own agent configs" ON agent_configs FOR ALL USING (auth.uid() = user_id);

-- İlan Arama Ajanı - Sonuçlar
CREATE TABLE agent_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users ON DELETE CASCADE,
  config_id UUID REFERENCES agent_configs ON DELETE CASCADE,
  title TEXT,
  company TEXT,
  location TEXT,
  url TEXT,
  snippet TEXT,
  found_at TIMESTAMP WITH TIME ZONE DEFAULT now(),
  is_read BOOLEAN DEFAULT false
);

ALTER TABLE agent_results ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users can manage own agent results" ON agent_results FOR ALL USING (auth.uid() = user_id);

-- Trigger: Yeni kullanıcı kaydında user_plans oluştur
CREATE OR REPLACE FUNCTION handle_new_user()
RETURNS TRIGGER AS $$
BEGIN
  INSERT INTO public.user_plans (user_id)
  VALUES (NEW.id);
  RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION handle_new_user();

-- Indexes
CREATE INDEX idx_analyses_user_id ON analyses(user_id);
CREATE INDEX idx_applications_user_id ON applications(user_id);
CREATE INDEX idx_applications_stage ON applications(stage);
CREATE INDEX idx_burnout_logs_user_id ON burnout_logs(user_id);
CREATE INDEX idx_agent_results_user_id ON agent_results(user_id);
CREATE INDEX idx_agent_results_is_read ON agent_results(is_read);
