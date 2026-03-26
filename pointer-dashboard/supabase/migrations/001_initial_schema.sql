CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── Projects ────────────────────────────────────────────────────────────────

CREATE TABLE projects (
  id          uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id     uuid REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  name        text NOT NULL,
  status      text DEFAULT 'active'
              CHECK (status IN ('active','archived','trash')),
  priority    text DEFAULT 'low'
              CHECK (priority IN ('low','medium','high')),
  theme       text CHECK (theme IN
              ('zorg','onderwijs','misinfo','veiligheid','wonen','overig')),
  live_date   date,
  created_at  timestamptz DEFAULT now(),
  deleted_at  timestamptz
);

-- ─── Project Credits ─────────────────────────────────────────────────────────

CREATE TABLE project_credits (
  id          uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id  uuid REFERENCES projects(id) ON DELETE CASCADE,
  role        text CHECK (role IN ('presentator','verslaggever','research',
              'camera','montage','vormgeving','productie',
              'contentstrateeg','samenstelling','eindredactie')),
  person_name text NOT NULL
);

-- ─── Project Context ─────────────────────────────────────────────────────────

CREATE TABLE project_context (
  id          uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id  uuid REFERENCES projects(id) ON DELETE CASCADE,
  field_type  text NOT NULL,
  content     text NOT NULL,
  updated_at  timestamptz DEFAULT now()
);

-- ─── Saved Items ─────────────────────────────────────────────────────────────

CREATE TABLE saved_items (
  id          uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id  uuid REFERENCES projects(id) ON DELETE CASCADE,
  user_id     uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  category    text NOT NULL,
  content     jsonb NOT NULL,
  score       numeric(3,1),
  is_favorite boolean DEFAULT true,
  created_at  timestamptz DEFAULT now()
);

-- ─── Analyzer Sessions ──────────────────────────────────────────────────────

CREATE TABLE analyzer_sessions (
  id          uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  project_id  uuid REFERENCES projects(id) ON DELETE SET NULL,
  user_id     uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  type        text CHECK (type IN ('deep_dive','ab_test','feed_preview')),
  input_data  jsonb,
  result_data jsonb,
  created_at  timestamptz DEFAULT now()
);

-- ─── Chat Sessions ──────────────────────────────────────────────────────────

CREATE TABLE chat_sessions (
  id           uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id      uuid REFERENCES auth.users(id) ON DELETE CASCADE,
  page_context text NOT NULL,
  project_id   uuid REFERENCES projects(id) ON DELETE SET NULL,
  messages     jsonb DEFAULT '[]'::jsonb,
  updated_at   timestamptz DEFAULT now()
);

-- ─── YouTube Channel Cache ──────────────────────────────────────────────────

CREATE TABLE yt_channel_cache (
  id           uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  fetched_at   timestamptz DEFAULT now(),
  channel_data jsonb,
  videos       jsonb,
  shorts       jsonb
);

-- ─── YouTube Video Analytics Cache ──────────────────────────────────────────

CREATE TABLE yt_video_analytics_cache (
  id              uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  video_id        text NOT NULL,
  period          text NOT NULL
                  CHECK (period IN ('24h','3d','7d','30d','60d','90d')),
  cached_at       timestamptz DEFAULT now(),
  metrics         jsonb NOT NULL,
  traffic_sources jsonb NOT NULL,
  organic_metrics jsonb NOT NULL,
  retention_data  jsonb,
  UNIQUE(video_id, period)
);

-- ─── YouTube OAuth Tokens ───────────────────────────────────────────────────

CREATE TABLE yt_oauth_tokens (
  id            uuid DEFAULT uuid_generate_v4() PRIMARY KEY,
  user_id       uuid REFERENCES auth.users(id) ON DELETE CASCADE UNIQUE,
  access_token  text NOT NULL,
  refresh_token text NOT NULL,
  expires_at    timestamptz NOT NULL,
  scope         text,
  updated_at    timestamptz DEFAULT now()
);

-- ─── Row Level Security ─────────────────────────────────────────────────────

ALTER TABLE projects               ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_credits        ENABLE ROW LEVEL SECURITY;
ALTER TABLE project_context        ENABLE ROW LEVEL SECURITY;
ALTER TABLE saved_items            ENABLE ROW LEVEL SECURITY;
ALTER TABLE analyzer_sessions      ENABLE ROW LEVEL SECURITY;
ALTER TABLE chat_sessions          ENABLE ROW LEVEL SECURITY;
ALTER TABLE yt_oauth_tokens        ENABLE ROW LEVEL SECURITY;

CREATE POLICY "own_projects"  ON projects
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "own_items"     ON saved_items
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "own_chats"     ON chat_sessions
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "own_analyzer"  ON analyzer_sessions
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "own_tokens"    ON yt_oauth_tokens
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "credits_via_project" ON project_credits FOR ALL USING (
  project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
);

CREATE POLICY "context_via_project" ON project_context FOR ALL USING (
  project_id IN (SELECT id FROM projects WHERE user_id = auth.uid())
);

-- ─── Indexes ────────────────────────────────────────────────────────────────

CREATE INDEX idx_projects_user_status
  ON projects(user_id, status);

CREATE INDEX idx_saved_items_project
  ON saved_items(project_id);

CREATE INDEX idx_saved_items_category
  ON saved_items(category);

CREATE INDEX idx_analytics_video_period
  ON yt_video_analytics_cache(video_id, period);

CREATE INDEX idx_analytics_cached_at
  ON yt_video_analytics_cache(cached_at);
