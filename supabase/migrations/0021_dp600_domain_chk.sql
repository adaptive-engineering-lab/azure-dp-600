-- DP-600 fork: swap the questions.domain CHECK constraint from the four
-- PL-300 domains to the three DP-600 domains (skills measured as of
-- 2026-10-19):
--
--   maintain-solution — Maintain a data analytics solution     (25–30%)
--   prepare-data      — Prepare data                           (45–50%)
--   semantic-models   — Implement and manage semantic models   (25–30%)
--
-- 0001_questions.sql still creates the PL-300 constraint. It is left as it
-- was applied, and the change lives here so the migration history stays
-- append-only.
--
-- No rows are rewritten or deleted. On a fresh project the bank is empty when
-- this runs. If a database still holds PL-300 rows ('model-data',
-- 'visualize-analyze', 'manage-secure'), adding the constraint fails, and
-- nothing changes. That is deliberate: deleting questions cascades to
-- learners' progress, so it should be a conscious, separate step.

alter table public.questions drop constraint if exists questions_domain_chk;

alter table public.questions add constraint questions_domain_chk
  check (domain in (
    'maintain-solution',
    'prepare-data',
    'semantic-models'
  ));
