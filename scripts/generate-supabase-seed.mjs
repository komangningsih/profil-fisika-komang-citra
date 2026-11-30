// Menghasilkan supabase/seed.sql dari src/data/seed.js
// Jalankan: npm run seed:sql
import { writeFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { dirname, join } from 'node:path'
import { initialMaterials, initialQuizzes } from '../src/data/seed.js'
import { estimateReadMinutes } from '../src/lib/utils.js'

const here = dirname(fileURLToPath(import.meta.url))
const output = join(here, '..', 'supabase', 'seed.sql')
const fallbackDate = '2026-11-09T00:00:00.000Z'

function text(value) {
  if (value === null || value === undefined) return 'null'
  const raw = String(value)
  const tag = ['$physics$', '$material$', '$markdown$', '$json$', '$quiz$'].find(
    (candidate) => !raw.includes(candidate),
  ) || '$seedtext$'
  return `${tag}${raw}${tag}`
}

function timestamp(value) {
  const date = value ? new Date(value) : new Date(fallbackDate)
  return `'${(Number.isNaN(date.getTime()) ? new Date(fallbackDate) : date).toISOString()}'::timestamptz`
}

const materialValues = initialMaterials
  .map((material) => {
    const created = timestamp(material.created_at)
    const updated = timestamp(material.updated_at || material.created_at)
    return `(
  ${text(material.id)},
  ${text(material.title)},
  ${text(material.slug)},
  ${text(material.category || 'Mekanika')},
  ${material.simulation_type ? text(material.simulation_type) : 'null'},
  ${text(material.excerpt || '')},
  ${text(material.content_markdown || '')},
  ${Number(material.read_minutes) || estimateReadMinutes(material.content_markdown || '')},
  ${Number(material.order) || 99},
  ${created},
  ${updated}
)`
  })
  .join(',\n')

const quizValues = initialQuizzes
  .map((quiz) => {
    const questions = JSON.stringify(Array.isArray(quiz.questions) ? quiz.questions : [])
    return `(
  ${text(quiz.id)},
  ${quiz.material_id ? text(quiz.material_id) : 'null'},
  ${text(quiz.title)},
  ${text(quiz.description || '')},
  ${text(questions)}::jsonb,
  ${timestamp(quiz.created_at)}
)`
  })
  .join(',\n')

const sql = `-- ============================================================
-- Fisika by Komang Citra — data contoh untuk Supabase
-- Dibuat otomatis oleh scripts/generate-supabase-seed.mjs
-- Jalankan setelah supabase/schema.sql.
-- ============================================================

insert into public.materials (
  id, title, slug, category, simulation_type, excerpt, content_markdown,
  read_minutes, display_order, created_at, updated_at
)
values
${materialValues}
on conflict (id) do update set
  title = excluded.title,
  slug = excluded.slug,
  category = excluded.category,
  simulation_type = excluded.simulation_type,
  excerpt = excluded.excerpt,
  content_markdown = excluded.content_markdown,
  read_minutes = excluded.read_minutes,
  display_order = excluded.display_order,
  updated_at = excluded.updated_at;

insert into public.quizzes (id, material_id, title, description, questions, created_at)
values
${quizValues}
on conflict (id) do update set
  material_id = excluded.material_id,
  title = excluded.title,
  description = excluded.description,
  questions = excluded.questions;
`

writeFileSync(output, sql, 'utf8')
console.log(`Wrote ${output}`)
