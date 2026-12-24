CREATE INDEX IF NOT EXISTS scan_limits_expires_at_idx
  ON scan_limits (expires_at);
