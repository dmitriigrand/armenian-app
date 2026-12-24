CREATE TABLE IF NOT EXISTS user_app_data (
  google_sub TEXT PRIMARY KEY,
  data_json TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);
