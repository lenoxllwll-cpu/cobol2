-- ============================================================
-- Supabase Setup - COBOL Article Lead Capture
-- Execute este arquivo no SQL Editor do seu projeto Supabase:
-- Dashboard > SQL Editor > New Query > Cole aqui > Run
-- ============================================================

CREATE TABLE IF NOT EXISTS leads_article_cobol (
  id               UUID        DEFAULT gen_random_uuid() PRIMARY KEY,
  name             TEXT        NOT NULL,
  reading_intent   TEXT,
  internet_income_stage TEXT,
  whatsapp         TEXT,
  created_at       TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  session_id       TEXT,
  source           TEXT        DEFAULT 'cobol-article-form',
  metadata         JSONB       DEFAULT '{}'::JSONB
);

-- Habilitar Row Level Security
ALTER TABLE leads_article_cobol ENABLE ROW LEVEL SECURITY;

-- Permitir inserts anônimos (formulário público)
CREATE POLICY "allow_public_insert"
  ON leads_article_cobol
  FOR INSERT
  TO anon
  WITH CHECK (true);

-- Índices para consultas rápidas
CREATE INDEX IF NOT EXISTS idx_leads_cobol_created_at
  ON leads_article_cobol (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_leads_cobol_session_id
  ON leads_article_cobol (session_id);

-- ============================================================
-- Pronto. A tabela leads_article_cobol está configurada.
-- ============================================================
