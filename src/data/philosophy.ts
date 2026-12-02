// Joey's data philosophy: nine principles in three pillars.
// Source of truth for the home manifesto section and /manifesto/.
// Long-form drafts live in the "Joey Sheridan data philosophy" doc.

export type Principle = {
  n: string; // "01".."09", also the anchor id (#p01)
  title: string; // headline motto
  mottos: string[]; // alternates
  body: string[]; // paragraphs
  practice: string;
};

export type Pillar = {
  name: string;
  about: string;
  principles: Principle[];
};

// Page-level mottos chosen by Joey (2026-12-01, hero and lab updated 2026-12-02).
export const mottos = {
  hero: { lead: 'Turning complexity', hit: 'into capability.' },
  philosophy: 'Truth is measured, not assumed.',
  work: 'Make the right way the only way.',
  lab: 'Build. Break. Discover.',
  lakehouse: 'Design for the domain. Engineer for scale.',
  askResume: 'Give AI senses.',
  medallion: 'Every layer earns more trust.', // draft
  about: 'Absorb complexity. Deliver simplicity.',
  notFound: 'Garbage in is a design flaw.',
};

export const goal = 'Data and AI systems people can trust, and act on.';
export const foundation = 'Evidence first. Everything else follows.';

export const pillars: Pillar[] = [
  {
    name: 'Truth',
    about: 'The data itself',
    principles: [
      {
        n: '01',
        title: 'Truth is measured, not assumed.',
        mottos: ['Data is truth. Everything else is a guess.', 'Good data is inconvenient.', 'Opinions are hypotheses. Data is the test.'],
        body: [
          'Every organization runs on stories: what customers want, why a process fails, which tool is best. Most of those stories are guesses that were never checked. Data can be wrong too, which is exactly why it has to be measured: measurement is how a team earns confidence in an answer instead of assuming it. Done well, data is the one input that doesn’t care who is senior in the room. Its job is to settle questions, not decorate slides.',
          'That’s why the most valuable data is often unwelcome. A dashboard that only confirms what everyone believed is a mirror, not an instrument. Systems should make the uncomfortable answer easy to find and hard to argue with: traceable to its source, reproducible, and in front of the people who need it.',
        ],
        practice: 'Capture raw data before interpreting it, keep lineage from every number back to its source, and design reports to answer a question rather than show off a metric.',
      },
      {
        n: '02',
        title: 'Trust is a data-quality metric.',
        mottos: ['If nobody trusts it, it doesn’t exist.', 'Accuracy you can’t prove is just luck.'],
        body: [
          'A dataset can be correct and still worthless if nobody believes it. The moment someone exports to a spreadsheet to “double-check,” the platform has failed, even if every row was right. So the real measure of a data system’s success is whether people act on its outputs without a second source.',
          'Trust grows when freshness is visible, when checks run before data is published instead of after a complaint, when failures are loud, and when a wrong number can be traced and fixed in minutes. It erodes from silent gaps, duplicate rows and numbers that change on refresh.',
        ],
        practice: 'Data tests at every layer, freshness and volume monitoring, loud failures, loads that give the same answer when run twice, and a clear owner for every table.',
      },
      {
        n: '03',
        title: 'Capture reality. Don’t transcribe it.',
        mottos: ['Capture at the source.', 'Observe directly. Report automatically.', 'Automate the capture, humanize the insight.'],
        body: [
          'Human-generated data has real value, but people are brilliant at judgment and terrible at transcription. Hand-entered data drifts: fields get skipped, units get guessed, timestamps get rounded to “this morning.” Instruments, logs and event streams record what happened, when it happened, the same way every time.',
          'The strongest pipelines move capture as close to the source as possible and keep people for what only people can supply: context, labels, decisions and the question worth asking.',
        ],
        practice: 'Ingest straight from instruments, APIs and logs; store raw, timestamped records; and treat every manual entry field as a candidate for automation.',
      },
    ],
  },
  {
    name: 'Design',
    about: 'The systems around it',
    principles: [
      {
        n: '04',
        title: 'Make the right way the only way.',
        mottos: ['Garbage in is a design flaw.', 'Enforce it in the schema, not the wiki.', 'Run it twice. Get the same answer.'],
        body: [
          'Bad data is rarely one person’s mistake. It’s a system that allowed the mistake. If a duplicate row can be inserted, eventually it will be. If a load breaks when it’s re-run, eventually someone will re-run it. Rules that live only in a wiki get forgotten on a busy Friday.',
          'Well-designed systems enforce best practice structurally. Foreign keys make orphans impossible, natural and composite keys make duplicates impossible, idempotent loads make retries safe, and typed schemas reject malformed input at the door. Once correctness is designed in, nobody has to remember it.',
        ],
        practice: 'Keys and constraints on every table, idempotent merge-style loads, schema validation at ingestion, and invalid states made impossible rather than merely discouraged.',
      },
      {
        n: '05',
        title: 'Absorb complexity. Deliver simplicity.',
        mottos: ['Design for intuition, not instruction.', 'Complexity belongs under the hood.', 'If you have to teach it, redesign it.'],
        body: [
          'Modern games don’t stop to teach you how to walk or jump. They build on instincts the player already has, so the game feels like an extension of your hands. Data systems should work the same way: the engineering complexity is the builder’s job to absorb, never the user’s to carry. If a new analyst needs a two-hour walkthrough to find the right table, the problem is the design, not the analyst.',
          'Intuitive design is how data cultures form. When the obvious path is the correct one, people explore on their own. Exploration turns into self-service, self-service into trust, and frictionless use is what makes automation stick instead of being worked around.',
        ],
        practice: 'Consistent naming, discoverable catalogs, sensible defaults, one obvious way to do common tasks, and testing a system by watching someone new use it.',
      },
      {
        n: '06',
        title: 'Design for the domain. Engineer for scale.',
        mottos: ['Constraints are the spec.', 'Modular now, massive later.'],
        body: [
          'There’s no universal best architecture, only architectures that fit their constraints. A cleanroom with isolated instruments, a trading desk with millisecond deadlines and a hobby project on a gaming PC need different answers. Name the real constraints first, and let them become the spec.',
          'Fitting the domain doesn’t mean painting yourself into a corner. Build in modules with clean contracts between ingestion, storage, transformation and serving, so each piece can be swapped or scaled on its own, with a visible path to the next order of magnitude.',
        ],
        practice: 'Write down constraints before choosing tools, separate layers with explicit contracts, prefer open formats, and scale one component without rewriting the rest.',
      },
    ],
  },
  {
    name: 'Intelligence',
    about: 'What learns from it',
    principles: [
      {
        n: '07',
        title: 'Intelligence is built upstream.',
        mottos: ['Models inherit their data.', 'Models amplify what they consume.', 'AI is downstream of data.'],
        body: [
          'An intelligent system is only as strong as the data it learns from and the data it can reach at runtime. A model trained on biased, stale or mislabeled data doesn’t fix those flaws. It learns them, scales them and states them with confidence.',
          'Effective AI starts well before anyone picks a model. That makes data engineering the foundation of applied AI, not a support function. The teams that win with AI won’t have the cleverest prompts. They’ll have the cleanest, best-governed data feeding their models.',
        ],
        practice: 'Curate and version training and evaluation data, keep test sets that reflect the real world, evaluate retrieval separately from generation, and trace model errors back to their data.',
      },
      {
        n: '08',
        title: 'Give AI senses.',
        mottos: ['Ground intelligence in the real world.', 'Give models more than memory.', 'Intelligence without grounding is just eloquence.'],
        body: [
          'Today’s AI lives in a relative space: fluent in language but blind to the physical and operational world that real systems depend on. On its own it can only reason about the words it’s given, so it fills gaps with plausible guesses.',
          'The path forward is to give AI senses. Ontologies and knowledge graphs model the world in a form a machine can navigate, and tools let a model query live systems, read real measurements and act within guardrails. Grounded this way, AI stops narrating and starts operating.',
        ],
        practice: 'Model the domain as an ontology or knowledge graph, expose trusted data through well-scoped tools, prefer retrieval with citations over recall, and keep a human in the loop for actions that matter.',
      },
      {
        n: '09',
        title: 'Change your mind when the data does.',
        mottos: ['Strong opinions, loosely held, quickly updated.', 'Every experiment is a data point.'],
        body: [
          'Nobody is right every time, but a person or a system can be right more often by updating quickly when the evidence changes. The real failure isn’t being wrong. It’s staying wrong because a decision was expensive, public, or someone’s favorite. If truth is measured, the measurement has to be allowed to overrule you.',
          'Systems should make pivoting cheap: disposable prototypes, small experiments, swappable components, and metrics honest enough to show when an idea isn’t working.',
        ],
        practice: 'Prototype before committing, define what “not working” looks like up front, keep components swappable, and write decisions down so they can be revisited with new data.',
      },
    ],
  },
];
