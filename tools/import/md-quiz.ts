/**
 * Import practice-quiz markdown from bank/knowledge/ into the seed bank.
 *
 * Source format (one file per Microsoft Learn module):
 *
 *   # DP-600 Practice Quiz — <module title>
 *   Source module: <learn.microsoft.com URL>
 *   DP-600 domains: **<Domain>** (hint) | **<Domain>** (hint)
 *
 * The exam code in both header lines is matched generically (`[A-Z]{2,3}-\d{3}`),
 * so a fork for another exam needs no change here. Domain prose must match
 * DOMAIN_PROSE below; the first bold domain is the domain for every item in
 * the file.
 *
 *   ## Section A — Multiple Choice
 *   **1.** <question>
 *   A. <option>
 *   B. <option>
 *   C. <option>
 *   D. <option>
 *
 *   (Each option on its own line, starting "A. " to "D. " — options on one
 *   shared line are not recognised and the question is skipped.)
 *
 *   ## Section B — True / False
 *   **11.** <statement> **(True/False)**
 *
 *   ## Section C — Scenario / Choose the Best Option
 *   (same shape as Section A)
 *
 *   ## Answer Key & Rationale
 *   **1. B — <restated answer>.** <rationale>
 *   **15. C.** <rationale>                  ← letter only
 *   **11. False.** <rationale>              ← true/false
 *
 * Every section becomes an `mcq` item. Section B's true/false statements use
 * a two-option MCQ (A = True, B = False) — the mcq schema requires only A and
 * B, so no filler distractors have to be invented.
 *
 * A newer per-module format is also accepted (see isNewFormat), detected by a
 * `## Questions` heading. It carries the module slug in a `**Learn module:**
 * <slug>` bullet and the domain in `**Exam link:** Domain <n>`, lists
 * questions as `**Q<n>.**` with A.–D. options, and answers them under a
 * `## Answer key` as `**Q<n>. <letter>.** <rationale>`. Every such question is
 * a four-option MCQ filed at difficulty 2.
 *
 * IDs are UUIDv5 over "<file stem>#<question number>", so re-running the
 * import is idempotent — the same question keeps the same id and the seed
 * CLI's cross-bank duplicate check stays happy.
 *
 * Usage:
 *   pnpm -C tools import:md               # write the seed file
 *   pnpm -C tools import:md -- --dry-run  # report only, write nothing
 */
import { createHash } from 'node:crypto';
import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const TOOLS_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REPO_ROOT = resolve(TOOLS_DIR, '..');
const KNOWLEDGE_DIR = resolve(REPO_ROOT, 'bank', 'knowledge');
const CONTENT_DIR = resolve(REPO_ROOT, 'supabase', 'seed', 'content');

type Domain = 'maintain-solution' | 'prepare-data' | 'semantic-models';

/**
 * Prose domain names as written in the quiz headers (DP-600 skills measured
 * as of 2026-10-19). Checked in order; the first match wins.
 */
const DOMAIN_PROSE: ReadonlyArray<[RegExp, Domain]> = [
  [/maintain a data analytics solution/i, 'maintain-solution'],
  [/implement and manage semantic models|semantic models?/i, 'semantic-models'],
  [/prepare (the )?data/i, 'prepare-data'],
];

/**
 * Microsoft Learn modules, keyed by the slug in their `Source module:` URL.
 *
 * `topic` becomes the module title, so the bank is grouped the way a learner
 * actually studies — by module — rather than by exam-objective phrasing.
 *
 * A module usually belongs to several learning paths, so `paths` lists them
 * all (they become tags) and `primaryPath` is the one it is filed under in the
 * UI. The primary is the path the module is *studied* in — the one that
 * explains its `order:` number — so grouping the picker by path reproduces
 * the study sequence. The order follows the five DP-600 learning paths
 * (lp1 → lp5); a module that appears in two paths is filed under the first
 * one reached. Path ids match exams.config.json → learningPaths.
 *
 * Name each quiz file `<order>-DP-600_<Module-Name>_Quiz.md` using the
 * `study order` noted beside its entry. New idStems are `DP-600_<slug>` —
 * independent of the filename, so a quiz file can be renamed freely.
 */
interface ModuleInfo {
  title: string;
  paths: string[];
  /**
   * Omitted for a module that belongs to no path in exams.config.json — it is
   * still worth registering for its canonical title, but it carries no path
   * tag, and the picker renders it without a path label.
   */
  primaryPath?: string;
  /**
   * The file stem question ids are hashed from — the one the module's rows
   * were first seeded under, pinned so that renumbering or renaming its quiz
   * file keeps every id. Without it a rename re-issues the module's ids, the
   * upsert-only seed leaves the old rows live beside the new ones, and the
   * only cleanup — deleting the old rows — cascades away learners' progress.
   * Only the `order:` tag follows the current filename.
   */
  idStem: string;
  /**
   * Study-order number, used for the `order:` tag when the quiz filename has
   * no leading number (the newer `## Questions` format names files by title,
   * e.g. "DP-600 MCQs 5.1 …", not "19-…"). A leading number in the filename
   * still wins, so a renumbered old-format file keeps behaving as before.
   */
  order?: number;
}

const MODULES: Record<string, ModuleInfo> = {
  // lp1 — Explore analytics data stores in Microsoft Fabric
  'introduction-end-analytics-use-microsoft-fabric': {
    title: 'Introduction to end-to-end analytics using Microsoft Fabric',
    paths: ['lp1'],
    primaryPath: 'lp1',
    idStem: 'DP-600_introduction-end-analytics-use-microsoft-fabric', // study order 1
  },
  'discover-data-onelake': {
    title: 'Discover and connect to data in OneLake',
    paths: ['lp1'],
    primaryPath: 'lp1',
    idStem: 'DP-600_discover-data-onelake', // study order 2
  },
  'get-started-lakehouses': {
    title: 'Get started with lakehouses in Microsoft Fabric',
    paths: ['lp1'],
    primaryPath: 'lp1',
    idStem: 'DP-600_get-started-lakehouses', // study order 3
  },
  'get-started-data-warehouse': {
    title: 'Get started with data warehouses in Microsoft Fabric',
    paths: ['lp1'],
    primaryPath: 'lp1',
    idStem: 'DP-600_get-started-data-warehouse', // study order 4
  },
  'get-started-kusto-fabric': {
    title: 'Get started with Real-Time Intelligence in Microsoft Fabric',
    paths: ['lp1'],
    primaryPath: 'lp1',
    idStem: 'DP-600_get-started-kusto-fabric', // study order 5
  },
  // lp2 — Design and transform analytics data in Microsoft Fabric
  'choose-data-store-fabric': {
    title: 'Choose data stores in Microsoft Fabric',
    paths: ['lp2'],
    primaryPath: 'lp2',
    idStem: 'DP-600_choose-data-store-fabric', // study order 6
  },
  'design-dimensional-models-fabric': {
    title: 'Design dimensional models for analytics in Microsoft Fabric',
    paths: ['lp2'],
    primaryPath: 'lp2',
    idStem: 'DP-600_design-dimensional-models-fabric', // study order 7
  },
  'fabric-transform-data-dataflows': {
    title: 'Transform data using Dataflows Gen2 in Microsoft Fabric',
    paths: ['lp2'],
    primaryPath: 'lp2',
    idStem: 'DP-600_fabric-transform-data-dataflows', // study order 8
  },
  'fabric-transform-data-notebooks': {
    title: 'Transform data using notebooks in Microsoft Fabric',
    paths: ['lp2'],
    primaryPath: 'lp2',
    idStem: 'DP-600_fabric-transform-data-notebooks', // study order 9
  },
  'fabric-transform-data-tsql': {
    title: 'Transform data using T-SQL in Microsoft Fabric',
    paths: ['lp2'],
    primaryPath: 'lp2',
    idStem: 'DP-600_fabric-transform-data-tsql', // study order 10
  },
  // lp3 — Design and manage semantic models in Microsoft Fabric
  'dax-power-bi-create-calculations': {
    title: 'Create DAX calculations in semantic models',
    paths: ['lp3'],
    primaryPath: 'lp3',
    idStem: 'DP-600_dax-power-bi-create-calculations', // study order 11
  },
  'design-semantic-models-scale': {
    title: 'Design semantic models for scale in Microsoft Fabric',
    paths: ['lp3'],
    primaryPath: 'lp3',
    idStem: 'DP-600_design-semantic-models-scale', // study order 12
  },
  'optimize-semantic-model-performance': {
    title: 'Optimize semantic model performance',
    paths: ['lp3'],
    primaryPath: 'lp3',
    idStem: 'DP-600_optimize-semantic-model-performance', // study order 13
  },
  'enforce-semantic-model-security': {
    title: 'Enforce semantic model security',
    paths: ['lp3'],
    primaryPath: 'lp3',
    idStem: 'DP-600_enforce-semantic-model-security', // study order 14
  },
  'manage-semantic-model-lifecycle': {
    title: 'Manage the semantic model development lifecycle',
    paths: ['lp3'],
    primaryPath: 'lp3',
    idStem: 'DP-600_manage-semantic-model-lifecycle', // study order 15
  },
  // lp4 — Prepare AI-ready analytics data in Microsoft Fabric
  'fabric-prepare-semantic-layer': {
    title: 'Prepare semantic models for AI in Power BI and Microsoft Fabric',
    paths: ['lp4'],
    primaryPath: 'lp4',
    idStem: 'DP-600_fabric-prepare-semantic-layer', // study order 16
  },
  'understand-fabric-iq-fundamentals': {
    title: 'Understand Microsoft Fabric IQ fundamentals',
    paths: ['lp4'],
    primaryPath: 'lp4',
    idStem: 'DP-600_understand-fabric-iq-fundamentals', // study order 17
  },
  'create-ontology-with-fabric-iq': {
    title: 'Create an ontology with Fabric IQ',
    paths: ['lp4'],
    primaryPath: 'lp4',
    idStem: 'DP-600_create-ontology-with-fabric-iq', // study order 18
  },
  // lp5 — Secure and govern analytics data in Microsoft Fabric
  'secure-data-access-in-fabric': {
    title: 'Secure data access in Microsoft Fabric',
    paths: ['lp5'],
    primaryPath: 'lp5',
    idStem: 'DP-600_secure-data-access-in-fabric',
    order: 19,
  },
  'secure-data-warehouse-in-microsoft-fabric': {
    title: 'Secure a Microsoft Fabric data warehouse',
    paths: ['lp5'],
    primaryPath: 'lp5',
    idStem: 'DP-600_secure-data-warehouse-in-microsoft-fabric',
    order: 20,
  },
  'fabric-govern-analytics-data': {
    title: 'Govern analytics data in Microsoft Fabric',
    paths: ['lp5'],
    primaryPath: 'lp5',
    idStem: 'DP-600_fabric-govern-analytics-data',
    order: 21,
  },
};

/** Pull the module slug out of a learn.microsoft.com/training/modules/<slug>/ URL. */
function moduleSlugFromUrl(url: string | undefined): string | undefined {
  return url?.match(/\/training\/modules\/([^/?#]+)/)?.[1];
}

/** Section A recalls facts, Section C reasons about a scenario. */
const DIFFICULTY_BY_SECTION: Record<Section, 1 | 2 | 3> = { A: 1, B: 1, C: 2 };

const LIMITS = {
  mcqQuestion: 600,
  mcqOption: 240,
  explanation: 1200,
} as const;

type Section = 'A' | 'B' | 'C';

interface ParsedQuestion {
  number: number;
  section: Section;
  prompt: string;
  options?: Record<'A' | 'B' | 'C' | 'D', string>;
}

interface ParsedAnswer {
  number: number;
  /** 'A'–'D' for multiple choice, 'True'/'False' for section B. */
  verdict: string;
  explanation: string;
}

interface BankItem {
  id: string;
  type: 'mcq';
  domain: Domain;
  topic: string;
  difficulty: 1 | 2 | 3;
  source: 'bank';
  tags: string[];
  content: Record<string, unknown>;
}

const warnings: string[] = [];
const warn = (msg: string): void => {
  warnings.push(msg);
};

/** RFC 4122 §4.3 name-based UUIDv5 (SHA-1), so ids are stable across runs. */
function uuidv5(name: string, namespace: string): string {
  const nsBytes = Buffer.from(namespace.replace(/-/g, ''), 'hex');
  const hash = createHash('sha1').update(nsBytes).update(Buffer.from(name, 'utf8')).digest();
  const bytes = Buffer.from(hash.subarray(0, 16));
  bytes[6] = (bytes[6]! & 0x0f) | 0x50; // version 5
  bytes[8] = (bytes[8]! & 0x3f) | 0x80; // RFC 4122 variant
  const hex = bytes.toString('hex');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

/** Fixed namespace for this bank — arbitrary but must never change. */
const NS = '6f9619ff-8b86-d011-b42d-00c04fc964ff';

/** Strip the markdown the schemas forbid, leaving readable plain text. */
function plain(md: string): string {
  return md
    .replace(/\*\*(.+?)\*\*/g, '$1')
    .replace(/\*(.+?)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[(.+?)\]\((.+?)\)/g, '$1')
    .replace(/\s+/g, ' ')
    .trim();
}

function slugify(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function capped(value: string, limit: number, label: string): string {
  if (value.length <= limit) return value;
  warn(`${label}: ${value.length} chars exceeds ${limit}; truncated at a word boundary`);
  const cut = value.slice(0, limit - 1);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > limit * 0.6 ? cut.slice(0, lastSpace) : cut).trimEnd()}…`;
}

function parseDomain(body: string, file: string): Domain {
  const line = body.match(/^[A-Z]{2,3}-\d{3} domains?:.*$/m)?.[0];
  if (!line) {
    warn(`${file}: no "DP-600 domain(s):" header line; defaulted to prepare-data`);
    return 'prepare-data';
  }
  // Headers may list several domains; the first is the module's primary one.
  const first = line.match(/\*\*(.+?)\*\*/)?.[1] ?? line;
  for (const [re, domain] of DOMAIN_PROSE) if (re.test(first)) return domain;
  warn(`${file}: unrecognised domain "${plain(first)}"; defaulted to prepare-data`);
  return 'prepare-data';
}

function parseQuestions(body: string, file: string): ParsedQuestion[] {
  const out: ParsedQuestion[] = [];
  const sectionRe = /^## Section ([ABC])\b.*$/gm;
  const marks = [...body.matchAll(sectionRe)];

  for (const [i, mark] of marks.entries()) {
    const section = mark[1] as Section;
    const start = mark.index! + mark[0].length;
    const end = i + 1 < marks.length ? marks[i + 1]!.index! : (body.match(/^## Answer Key/m)?.index ?? body.length);
    const chunk = body.slice(start, end);

    // A question runs from its "**N.**" marker to the next one (or chunk end).
    // `$(?![\s\S])` is end-of-input; plain `$` would match every line end
    // under /m, and JS has no \Z.
    const qRe = /^\*\*(\d+)\.\*\*\s*([\s\S]*?)(?=^\*\*\d+\.\*\*|$(?![\s\S]))/gm;
    for (const m of chunk.matchAll(qRe)) {
      const number = Number(m[1]);
      const raw = m[2]!.trim();
      if (section === 'B') {
        out.push({ number, section, prompt: plain(raw.replace(/\*\*\(True\/False\)\*\*/i, '')) });
        continue;
      }
      const optRe = /^([A-D])\.\s+(.+)$/gm;
      const options = {} as Record<'A' | 'B' | 'C' | 'D', string>;
      let promptEnd = raw.length;
      for (const o of raw.matchAll(optRe)) {
        if (o.index! < promptEnd) promptEnd = o.index!;
        options[o[1] as 'A'] = plain(o[2]!);
      }
      const missing = (['A', 'B', 'C', 'D'] as const).filter((k) => !options[k]);
      if (missing.length > 0) {
        warn(`${file} Q${number}: missing option(s) ${missing.join(', ')}; skipped`);
        continue;
      }
      out.push({ number, section, prompt: plain(raw.slice(0, promptEnd)), options });
    }
  }
  return out;
}

function parseAnswers(body: string, file: string): Map<number, ParsedAnswer> {
  const map = new Map<number, ParsedAnswer>();
  const keyStart = body.match(/^## Answer Key.*$/m);
  if (!keyStart) {
    warn(`${file}: no "## Answer Key" section; every question in this file is unanswerable`);
    return map;
  }
  const chunk = body.slice(keyStart.index! + keyStart[0].length);

  // Three observed shapes:
  //   **1. B — restated answer.** rationale
  //   **15. C.** rationale
  //   **11. False.** rationale
  const re =
    /^\*\*(\d+)\.\s*(?:([A-D])(?:\s*[—–-]\s*[^*]*?)?|(True|False))\.?\*\*\s*([\s\S]*?)(?=^\*\*\d+\.|^---|$(?![\s\S]))/gm;
  for (const m of chunk.matchAll(re)) {
    const number = Number(m[1]);
    const verdict = (m[2] ?? m[3])!;
    map.set(number, { number, verdict, explanation: plain(m[4] ?? '') });
  }
  return map;
}

/**
 * The newer per-module format (lp5 onward) is detected by a `## Questions`
 * heading. It carries the module slug in a `**Learn module:** <slug>` bullet
 * and the primary domain in `**Exam link:** Domain <n>`, lists questions as
 * `**Q<n>.**` with A.–D. options, and answers them under `## Answer key` as
 * `**Q<n>. <letter>.** <rationale>`. The older Section A/B/C files, with their
 * `Source module:` URL and `DP-600 domains:` line, are left to the original
 * parser below.
 */
function isNewFormat(body: string): boolean {
  return /^##\s+Questions\s*$/m.test(body);
}

/** Exam-skills domain numbers (DP-600, skills measured as of 2026-10-19). */
const DOMAIN_BY_NUMBER: Record<string, Domain> = {
  '1': 'maintain-solution',
  '2': 'prepare-data',
  '3': 'semantic-models',
};

/**
 * New-format files hold one flat list rather than recall/scenario sections, so
 * there is no per-question difficulty signal. They are exam-style practice
 * questions, so each is filed at the middle level.
 */
const NEW_FORMAT_DIFFICULTY: 1 | 2 | 3 = 2;

/** "**Learn module:** secure-data-access-in-fabric. Units used: …" */
function parseModuleSlugNew(body: string): string | undefined {
  return body.match(/\*\*Learn module:\*\*\s*([a-z0-9][a-z0-9-]*)/i)?.[1];
}

/** "**Exam link:** Domain 1, subskills …" — the first number is the domain. */
function parseDomainNew(body: string, file: string): Domain {
  const n = body.match(/\*\*Exam link:\*\*\s*Domain\s*(\d+)/i)?.[1];
  const domain = n ? DOMAIN_BY_NUMBER[n] : undefined;
  if (!domain) {
    warn(`${file}: no "**Exam link:** Domain <n>" header; defaulted to maintain-solution`);
    return 'maintain-solution';
  }
  return domain;
}

function parseQuestionsNew(body: string, file: string): ParsedQuestion[] {
  const start = body.match(/^##\s+Questions\s*$/m);
  if (!start) return [];
  const end = body.match(/^##\s+Answer key/im)?.index ?? body.length;
  const chunk = body.slice(start.index! + start[0].length, end);

  const out: ParsedQuestion[] = [];
  // A question runs from its "**Q<n>.**" marker to the next one (or chunk end).
  const qRe = /^\*\*Q(\d+)\.\*\*\s*([\s\S]*?)(?=^\*\*Q\d+\.\*\*|$(?![\s\S]))/gm;
  for (const m of chunk.matchAll(qRe)) {
    const number = Number(m[1]);
    const raw = m[2]!.trim();
    const optRe = /^([A-D])\.\s+(.+)$/gm;
    const options = {} as Record<'A' | 'B' | 'C' | 'D', string>;
    let promptEnd = raw.length;
    for (const o of raw.matchAll(optRe)) {
      if (o.index! < promptEnd) promptEnd = o.index!;
      options[o[1] as 'A'] = plain(o[2]!);
    }
    const missing = (['A', 'B', 'C', 'D'] as const).filter((k) => !options[k]);
    if (missing.length > 0) {
      warn(`${file} Q${number}: missing option(s) ${missing.join(', ')}; skipped`);
      continue;
    }
    // section is unused for this format (difficulty is fixed), 'A' is filler.
    out.push({ number, section: 'A', prompt: plain(raw.slice(0, promptEnd)), options });
  }
  return out;
}

function parseAnswersNew(body: string, file: string): Map<number, ParsedAnswer> {
  const map = new Map<number, ParsedAnswer>();
  const keyStart = body.match(/^##\s+Answer key.*$/im);
  if (!keyStart) {
    warn(`${file}: no "## Answer key" section; every question in this file is unanswerable`);
    return map;
  }
  const chunk = body.slice(keyStart.index! + keyStart[0].length);
  // "**Q1. C.** rationale" — a bare letter, optionally restated after a dash.
  const re =
    /^\*\*Q(\d+)\.\s*([A-D])(?:\s*[—–-]\s*[^*]*?)?\.?\*\*\s*([\s\S]*?)(?=^\*\*Q\d+\.|^---|$(?![\s\S]))/gm;
  for (const m of chunk.matchAll(re)) {
    const number = Number(m[1]);
    map.set(number, { number, verdict: m[2]!, explanation: plain(m[3] ?? '') });
  }
  return map;
}

/** Build items from a new-format (`## Questions`) file. Four-option MCQ only. */
function buildItemsNewFormat(file: string, body: string): BankItem[] {
  const stem = file.replace(/\.md$/, '');
  const domain = parseDomainNew(body, file);
  const headingTitle = plain(body.match(/^#\s+(.+)$/m)?.[1] ?? stem);

  const slug = parseModuleSlugNew(body);
  const info = slug ? MODULES[slug] : undefined;
  if (slug && !info) {
    warn(`${file}: module "${slug}" is not in MODULES; using the file heading as topic and tagging no learning path`);
  } else if (!slug) {
    warn(`${file}: no parsable "**Learn module:**" slug; using the file heading as topic`);
  }
  const topic = info?.title ?? headingTitle;

  // These files are named by title, not by study order, so prefer a leading
  // number in the filename but fall back to the module's registered order.
  const orderPrefix = stem.match(/^(\d+)/)?.[1];
  const orderNum = orderPrefix ? Number(orderPrefix) : info?.order;
  if (orderNum === undefined) {
    warn(`${file}: no leading number in the filename and no "order" in MODULES; the module picker falls back to alphabetical order`);
  }
  const orderTag = orderNum !== undefined ? `order:${orderNum}` : undefined;
  const pathTags = (info?.paths ?? []).map((p) => `path:${p}`);
  const moduleTag = slug ? `module:${slug}` : undefined;
  const primaryPathTag = info?.primaryPath ? `primary-path:${info.primaryPath}` : undefined;

  const questions = parseQuestionsNew(body, file);
  const answers = parseAnswersNew(body, file);
  const difficulty = NEW_FORMAT_DIFFICULTY;
  const items: BankItem[] = [];

  for (const q of questions) {
    const a = answers.get(q.number);
    if (!a) {
      warn(`${file} Q${q.number}: no answer-key entry; skipped`);
      continue;
    }
    if (!/^[A-D]$/.test(a.verdict)) {
      warn(`${file} Q${q.number}: answer "${a.verdict}" is not A–D; skipped`);
      continue;
    }
    const id = uuidv5(`${info?.idStem ?? stem}#${q.number}`, NS);
    const tags = [
      domain,
      slugify(topic),
      `level-${difficulty}`,
      ...(orderTag ? [orderTag] : []),
      ...(moduleTag ? [moduleTag] : []),
      ...pathTags,
      ...(primaryPathTag ? [primaryPathTag] : []),
    ];
    const explanation = capped(a.explanation, LIMITS.explanation, `${file} Q${q.number} explanation`);
    const options = Object.fromEntries(
      (['A', 'B', 'C', 'D'] as const).map((k) => [
        k,
        capped(q.options![k], LIMITS.mcqOption, `${file} Q${q.number} option ${k}`),
      ]),
    ) as Record<'A' | 'B' | 'C' | 'D', string>;

    items.push({
      id,
      type: 'mcq',
      domain,
      topic,
      difficulty,
      source: 'bank',
      tags,
      content: {
        question: capped(q.prompt, LIMITS.mcqQuestion, `${file} Q${q.number} question`),
        options,
        correct: a.verdict,
        explanation,
      },
    });
  }
  return items;
}

function buildItems(file: string, body: string): BankItem[] {
  if (isNewFormat(body)) return buildItemsNewFormat(file, body);
  const stem = file.replace(/\.md$/, '');
  const domain = parseDomain(body, file);
  const headingTitle = plain(body.match(/^#\s+(.+)$/m)?.[1] ?? stem).replace(
    /^[A-Z]{2,3}-\d{3} Practice Quiz\s*[—–-]\s*/,
    '',
  );
  const sourceUrl = body.match(/^Source module:\s*(\S+)/m)?.[1];

  // The module is the unit of study, so it is the topic. Prefer the canonical
  // Learn title over the quiz heading, which is hand-typed and drifts.
  const slug = moduleSlugFromUrl(sourceUrl);
  const info = slug ? MODULES[slug] : undefined;
  if (slug && !info) {
    warn(`${file}: module "${slug}" is not in MODULES; using the quiz heading as topic and tagging no learning path`);
  } else if (!slug) {
    warn(`${file}: no parsable "Source module:" URL; using the quiz heading as topic`);
  }
  const topic = info?.title ?? headingTitle;
  // The leading number in the filename is the order the modules are meant to
  // be worked through, so carry it into the bank — it is not derivable from
  // anything else once the file name is gone.
  const orderPrefix = stem.match(/^(\d+)/)?.[1];
  if (!orderPrefix) {
    warn(`${file}: filename has no leading number; the module picker will fall back to alphabetical order`);
  }
  const orderTag = orderPrefix ? `order:${Number(orderPrefix)}` : undefined;
  const pathTags = (info?.paths ?? []).map((p) => `path:${p}`);
  const moduleTag = slug ? `module:${slug}` : undefined;
  const primaryPathTag = info?.primaryPath ? `primary-path:${info.primaryPath}` : undefined;

  const questions = parseQuestions(body, file);
  const answers = parseAnswers(body, file);
  const items: BankItem[] = [];

  for (const q of questions) {
    const a = answers.get(q.number);
    if (!a) {
      warn(`${file} Q${q.number}: no answer-key entry; skipped`);
      continue;
    }
    const difficulty = DIFFICULTY_BY_SECTION[q.section];
    const id = uuidv5(`${info?.idStem ?? stem}#${q.number}`, NS);
    const tags = [
      domain,
      slugify(topic),
      `level-${difficulty}`,
      ...(orderTag ? [orderTag] : []),
      ...(moduleTag ? [moduleTag] : []),
      ...pathTags,
      ...(primaryPathTag ? [primaryPathTag] : []),
    ];
    // Provenance is carried by `topic` and the module/path tags and rendered
    // by SourceLine, so the URL is not repeated inside the explanation.
    const explanation = capped(a.explanation, LIMITS.explanation, `${file} Q${q.number} explanation`);

    if (q.section === 'B') {
      if (a.verdict !== 'True' && a.verdict !== 'False') {
        warn(`${file} Q${q.number}: section B answer is "${a.verdict}", expected True/False; skipped`);
        continue;
      }
      items.push({
        id,
        type: 'mcq',
        domain,
        topic,
        difficulty,
        source: 'bank',
        tags,
        content: {
          question: capped(`True or false? ${q.prompt}`, LIMITS.mcqQuestion, `${file} Q${q.number} question`),
          options: { A: 'True', B: 'False' },
          correct: a.verdict === 'True' ? 'A' : 'B',
          explanation,
        },
      });
      continue;
    }

    if (!/^[A-D]$/.test(a.verdict)) {
      warn(`${file} Q${q.number}: answer "${a.verdict}" is not A–D; skipped`);
      continue;
    }
    const options = Object.fromEntries(
      (['A', 'B', 'C', 'D'] as const).map((k) => [
        k,
        capped(q.options![k], LIMITS.mcqOption, `${file} Q${q.number} option ${k}`),
      ]),
    ) as Record<'A' | 'B' | 'C' | 'D', string>;

    items.push({
      id,
      type: 'mcq',
      domain,
      topic,
      difficulty,
      source: 'bank',
      tags,
      content: {
        question: capped(q.prompt, LIMITS.mcqQuestion, `${file} Q${q.number} question`),
        options,
        correct: a.verdict,
        explanation,
      },
    });
  }
  return items;
}

/**
 * Correct-answer distribution, e.g. "A 4 · B 3 · C 4 · D 3  |  True 2 · False 2".
 *
 * Source quizzes drift toward one letter (the DP-700 bank had B correct in
 * about half its items), which lets a learner guess their way up the score.
 * Fixing that after the fact means reshuffling options *and* rewriting the
 * letters quoted in explanations, so it is checked here, while authoring.
 * Warns when one letter is correct in more than 40% of the four-option items
 * (once there are at least 5), when a letter is never correct (from 8), and
 * when every true/false item has the same answer (from 3).
 */
function answerSpread(items: BankItem[], label: string): string {
  const four = items.filter((i) => Object.keys(i.content.options as object).length === 4);
  const two = items.filter((i) => Object.keys(i.content.options as object).length === 2);
  const letters = (['A', 'B', 'C', 'D'] as const).map(
    (l) => [l, four.filter((i) => i.content.correct === l).length] as const,
  );
  const trues = two.filter((i) => i.content.correct === 'A').length;
  const falses = two.length - trues;

  if (four.length >= 5) {
    for (const [l, n] of letters) {
      if (n / four.length > 0.4) {
        warn(`${label}: ${l} is correct in ${n} of ${four.length} four-option items (> 40%) — rebalance`);
      }
      if (four.length >= 8 && n === 0) warn(`${label}: ${l} is never the correct answer — rebalance`);
    }
  }
  if (two.length >= 3 && (trues === 0 || falses === 0)) {
    warn(`${label}: all ${two.length} true/false items are ${trues === 0 ? 'False' : 'True'} — mix them`);
  }

  const fourPart = letters.map(([l, n]) => `${l} ${n}`).join(' · ');
  return two.length > 0 ? `${fourPart}  |  True ${trues} · False ${falses}` : fourPart;
}

function main(): void {
  const dryRun = process.argv.includes('--dry-run');
  const files = readdirSync(KNOWLEDGE_DIR).filter((f) => f.endsWith('.md') && f !== 'README.md').sort();
  if (files.length === 0) {
    // An empty bank is a valid state for a fresh fork: write an empty seed
    // file so `seed:validate` and `seed` run cleanly before any quiz exists.
    console.log(`No .md quiz files in ${KNOWLEDGE_DIR} — the bank is empty.`);
    if (dryRun) {
      console.log('--dry-run: no files written.');
      return;
    }
    writeFileSync(resolve(CONTENT_DIR, 'mcq.json'), '[]\n');
    console.log('Wrote 0 → supabase/seed/content/mcq.json');
    return;
  }

  const all: BankItem[] = [];
  for (const file of files) {
    const items = buildItems(file, readFileSync(resolve(KNOWLEDGE_DIR, file), 'utf8'));
    const trueFalse = items.filter((i) => Object.keys(i.content.options as object).length === 2).length;
    console.log(
      `${file.padEnd(46)} ${String(items.length).padStart(3)} items  ` +
        `(${items.length - trueFalse} four-option, ${trueFalse} true/false)  → ${items[0]?.domain ?? '—'}`,
    );
    console.log(`${''.padEnd(46)} answers ${answerSpread(items, file)}`);
    all.push(...items);
  }

  const seen = new Set<string>();
  for (const item of all) {
    if (seen.has(item.id)) warn(`duplicate id ${item.id} — check for repeated question numbers`);
    seen.add(item.id);
  }

  // Two modules pinned to one stem would hash onto each other's ids.
  const pinned = new Map<string, string>();
  for (const [slug, info] of Object.entries(MODULES)) {
    const other = pinned.get(info.idStem);
    if (other) warn(`modules "${other}" and "${slug}" share idStem "${info.idStem}"; their ids collide`);
    pinned.set(info.idStem, slug);
  }

  // The same question twice in one module — usually a pasted repeat.
  const prompts = new Map<string, string>();
  for (const item of all) {
    const key = `${item.topic}|${String(item.content.question).toLowerCase().replace(/[^a-z0-9]/g, '')}`;
    const other = prompts.get(key);
    if (other) warn(`"${item.topic}": items ${other} and ${item.id} ask the same question`);
    prompts.set(key, item.id);
  }

  const trueFalse = all.filter((i) => Object.keys(i.content.options as object).length === 2).length;
  console.log(
    `\nTotal: ${all.length} mcq — ${all.length - trueFalse} four-option, ${trueFalse} true/false, 0 code-review`,
  );
  console.log(`  answers ${answerSpread(all, 'whole bank')}`);
  const byDomain = new Map<string, number>();
  for (const i of all) byDomain.set(i.domain, (byDomain.get(i.domain) ?? 0) + 1);
  for (const [d, n] of [...byDomain].sort()) console.log(`  ${d.padEnd(18)} ${n}`);

  if (warnings.length > 0) {
    console.log(`\n${warnings.length} warning(s):`);
    for (const w of warnings) console.log(`  ! ${w}`);
  }

  if (dryRun) {
    console.log('\n--dry-run: no files written.');
    return;
  }
  writeFileSync(resolve(CONTENT_DIR, 'mcq.json'), `${JSON.stringify(all, null, 2)}\n`);
  console.log(`\nWrote ${all.length} → supabase/seed/content/mcq.json`);
  console.log('code-review.json left untouched (no code snippets in the source files).');
}

main();
