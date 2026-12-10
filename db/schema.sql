-- db/schema.sql
-- Schema Neon (Postgres) usato da form del sito, pannello admin e cron di pulizia.
-- Ricostruito dalle query in src/pages/api/** e src/pages/admin/**.
-- Idempotente: su un database che ha già le tabelle non cambia nulla
-- (crea solo gli indici mancanti). Da eseguire nella SQL console di Neon.

CREATE TABLE IF NOT EXISTS contact_submissions (
  id            uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  locale        text        NOT NULL DEFAULT 'en',
  name          text        NOT NULL,
  email         text,
  phone         text,
  company       text,
  message       text        NOT NULL,
  consent_given boolean     NOT NULL DEFAULT false,
  is_read       boolean     NOT NULL DEFAULT false,
  created_at    timestamptz NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS job_applications (
  id                   uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  locale               text        NOT NULL DEFAULT 'en',
  name                 text        NOT NULL,
  email                text,
  phone                text,
  message              text,
  -- File su Vercel Blob (access: 'private'), letto da /api/admin/cv/[id]/
  cv_blob_pathname     text        NOT NULL,
  cv_original_filename text        NOT NULL,
  cv_mime_type         text        NOT NULL,
  cv_size_bytes        integer,
  consent_given        boolean     NOT NULL DEFAULT false,
  is_read              boolean     NOT NULL DEFAULT false,
  created_at           timestamptz NOT NULL DEFAULT now()
);

-- Limite invii dei form e tentativi di login falliti (IP salvato solo come HMAC).
CREATE TABLE IF NOT EXISTS rate_limits (
  id         bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ip_hash    text        NOT NULL,
  endpoint   text        NOT NULL,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS contact_submissions_created_at_idx ON contact_submissions (created_at DESC);
CREATE INDEX IF NOT EXISTS job_applications_created_at_idx ON job_applications (created_at DESC);
CREATE INDEX IF NOT EXISTS rate_limits_lookup_idx ON rate_limits (ip_hash, endpoint, created_at);
