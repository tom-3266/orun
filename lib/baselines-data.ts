export type Phase = {
  n: string;
  title: string;
  body: string;
  time?: string;
  verifiedBy: string;
};

export type Arc = {
  kicker: string;
  title: string;
  body: string;
  phases: Phase[];
};

export type CompItem = { code: string; body: string };

export type ComponentGroup = {
  title: string;
  sub?: string;
  items?: CompItem[];
  dense?: string[];
};

export type LaneColumn = {
  label: string;
  profile: string;
  items: string[];
  note?: string;
};

export type Lane = {
  type: string;
  title: string;
  body: string;
  columns: [LaneColumn, LaneColumn];
};

export type InfoCard = { kicker: string; title: string; body: string };

export type Rail = { kicker: string; title: string; body: string };

export type Stat = { value: string; label: string };

export type BaselineData = {
  slug: string;
  name: string;
  metaDescription: string;
  version: string;
  provider: string;
  buildTime: string;
  lede: string;
  buildHref: string;
  repoHref: string;
  repoSlug: string;
  listingSummary: string;
  stackChips: string[];
  stats: Stat[];
  statsNote: string;
  arcs: Arc[];
  phasesFootnote: string;
  componentGroups: ComponentGroup[];
  lanes: Lane[];
  pipelineCards: InfoCard[];
  environmentCards: InfoCard[];
  guardrails: Rail[];
  ctaBody: string;
};

const SHARED_LANES: Lane[] = [
  {
    type: "type: turbo-package",
    title: "Shared package",
    body: "The workspace packages every Worker compiles against — contracts, database, policy engine, SDK, CLI — and the per-context test suites that sit beside them.",
    columns: [
      {
        label: "On every pull request",
        profile: "profile: quick-check",
        items: ["setup-pnpm · setup-node", "install workspace (frozen lockfile)", "verify package structure"],
        note: "Packages are compiled transitively rather than in a lane of their own: every Worker's build builds its workspace dependencies first, so a broken contract turns the lane of every component that imports it red.",
      },
      {
        label: "On merge to main",
        profile: "profile: quick-check",
        items: ["the same lane, re-asserted on main"],
        note: "Shared packages have nothing to deploy — they are consumed by the components that do.",
      },
    ],
  },
  {
    type: "type: terraform",
    title: "Terraform data plane",
    body: "Every provisioned resource is a component with the same lane. Plans are visible on the pull request; only merges apply.",
    columns: [
      {
        label: "On every pull request",
        profile: "profile: plan-only",
        items: ["setup terraform", "broker provider credentials", "resolve environment + context", "fmt", "init", "select workspace", "validate", "plan"],
        note: "No lock is taken, so a plan can never block a concurrent apply.",
      },
      {
        label: "On merge to main",
        profile: "profile: apply",
        items: ["everything the pull-request lane ran", "apply"],
      },
    ],
  },
  {
    type: "type: db-migrate",
    title: "Database migrations",
    body: "Migrations are a component, not a deploy-script afterthought: what a merge will apply is reported on the pull request that proposes it.",
    columns: [
      {
        label: "On every pull request",
        profile: "profile: plan",
        items: ["setup-pnpm · setup-node", "install workspace", "build", "broker credentials", "plan pending migrations"],
        note: "Authenticates and reports pending migrations without touching the database.",
      },
      {
        label: "On merge to main",
        profile: "profile: apply",
        items: ["everything the pull-request lane ran", "apply pending migrations"],
      },
    ],
  },
  {
    type: "type: cloudflare-worker-turbo",
    title: "Cloudflare Worker",
    body: "A bounded-context Worker built through Turborepo, verified offline on every pull request and deployed per environment on merge.",
    columns: [
      {
        label: "On every pull request",
        profile: "profile: verify",
        items: [
          "setup-pnpm · setup-node",
          "install workspace (frozen lockfile)",
          "verify component structure",
          "render bindings from the committed fixture",
          "build",
          "typecheck",
          "wrangler deploy --dry-run",
        ],
        note: "Runs with no cloud credentials and no state backend — a pull request cannot obtain them.",
      },
      {
        label: "On merge to main",
        profile: "profile: deploy",
        items: [
          "everything the pull-request lane ran",
          "resolve binding IDs from the wiring manifest",
          "re-render the live wrangler config",
          "pre-deploy hook",
          "migrate",
          "deploy",
          "hydrate runtime secrets (partial seed hard-fails)",
          "smoke the deployed URL",
        ],
        note: "Selected only when the trigger is a push to main, and gated on a clean git tree plus approval.",
      },
    ],
  },
  {
    type: "type: cloudflare-workers-assets-turbo",
    title: "Next.js console on Workers + Static Assets",
    body: "The console builds through OpenNext into a Worker entrypoint plus an assets directory, deployed together in one upload.",
    columns: [
      {
        label: "On every pull request",
        profile: "profile: verify",
        items: ["setup-pnpm · setup-node", "install workspace (frozen lockfile)", "verify component structure", "build", "verify build output", "wrangler deploy --dry-run"],
        note: "Offline: build output is verified structurally, then dry-run.",
      },
      {
        label: "On merge to main",
        profile: "profile: deploy",
        items: ["everything the pull-request lane ran", "deploy Worker + assets", "smoke the console and the edge /health endpoint"],
        note: "Push-to-main only. The smoke step re-probes until the edge serves the new version, so a green check means live.",
      },
    ],
  },
];

const SHARED_PIPELINE_CARDS: InfoCard[] = [
  {
    kicker: "Pull request",
    title: "On a pull request",
    body: "Each component in scope runs its composition's verify lane, with no remote state and no cloud credentials. Superseded runs on the same branch are cancelled, because each push re-plans from scratch.",
  },
  {
    kicker: "Merge",
    title: "On merge to main",
    body: "The same plan runs with deploy profiles selected by trigger, coordinated through remote state so concurrent components take leases rather than collide. Each merge to main gets its own concurrency group: a superseded run would otherwise leave its components unconverged.",
  },
];

const SHARED_ENVIRONMENT_CARDS: InfoCard[] = [
  { kicker: "dev", title: "Verify only", body: "No provisioned data plane, by design. It exists so every lane can be dry-run per environment." },
  { kicker: "stage", title: "Live", body: "Full data plane. Every merge to main converges it first." },
  { kicker: "prod", title: "Live", body: "Full data plane, promoted behind stage in the same run." },
];

const SHARED_GUARDRAILS: Rail[] = [
  {
    kicker: "AUTHORIZATION",
    title: "One place decides who may do what",
    body: "Account, organization and project roles resolve through a single policy engine, exposed as an authorization API, an effective-permissions read, and role-assignment validation. The Worker, the SDK and the console link the same engine, so a permission cannot mean one thing in the API and another in the UI.",
  },
  {
    kicker: "AUDIT",
    title: "An audit trail that ages out on purpose",
    body: "Mutations land in the event stream with actor, subject and request id. Streams, groups and dead letters are first-class, and a scheduled retention sweep runs off-peak in batched, capped, idempotent deletes — so retention is a policy you set, not a table that grows until someone notices.",
  },
  {
    kicker: "SAFE RETRIES",
    title: "Idempotency at the edge, not per endpoint",
    body: "Every unsafe method carrying an Idempotency-Key is resolved against a durable replay store before the request reaches a context Worker; a hit replays the stored response without re-executing. A malformed key is rejected before the store is touched, and a store outage degrades to execute-once rather than returning a 5xx.",
  },
  {
    kicker: "ABUSE",
    title: "Rate limits with two independent buckets",
    body: "A token bucket per organization and a second per identity fingerprint, with anonymous traffic falling back to route family plus source IP so a single caller cannot dodge the limit by dropping its token. It fails open with a logged warning: a limiter outage must not become an outage.",
  },
  {
    kicker: "CONFIG",
    title: "Secrets, config and flags on one lattice",
    body: "The set of legal scopes is closed and ordered, so resolution is a short walk with a printable order instead of a search over every combination of pinned dimensions. Flag bucketing is deterministic and shared by the Worker, the SDK and the console — three approximations of a hash agree right up until a user reports flicker.",
  },
  {
    kicker: "CI POSTURE",
    title: "A pull request cannot reach production",
    body: "Verify lanes are offline by construction: bindings render from a committed fixture, the deploy is a dry run, and no state backend is contacted. The deploy profile is selectable only when the trigger is a push to main, and carries a clean-tree requirement and an approval gate. This is a property of the pipeline, not a convention reviewers uphold.",
  },
  {
    kicker: "DATABASE",
    title: "Migrations are reviewed before they run",
    body: "The migration component plans on the pull request — authenticating and reporting exactly what is pending — and applies only after merge. What will happen to the database is on the diff that proposes it.",
  },
  {
    kicker: "SECRETS",
    title: "Nothing credential-shaped is committed",
    body: "Worker configuration is rendered at deploy time from the wiring manifest, never checked in with real resource IDs. Runtime secrets hydrate after the deploy from escrow documents, and a partial seed fails the lane loudly instead of leaving a Worker half-configured.",
  },
  {
    kicker: "PROOF",
    title: "Green means answering, not uploaded",
    body: "Every deploy lane ends in a smoke step that probes the deployed URL and the edge health endpoint, retrying against propagation. A Worker upload returns before every edge serves the new version, so the check that matters is the one made afterwards.",
  },
];

const BOUNDED_CONTEXTS: CompItem[] = [
  { code: "identity-worker", body: "Authentication runtime: sessions, token mint and refresh, magic-link and OAuth flows." },
  { code: "membership-worker", body: "Organizations, members, roles, invitations and join requests — the tenancy spine." },
  { code: "projects-worker", body: "Projects and their environments inside a workspace." },
  { code: "policy-worker", body: "Authorization decisions. Every permission question in the product resolves here, against one engine." },
  { code: "events-worker", body: "The event stream and the audit trail — streams, groups, dead letters, and a scheduled retention sweep." },
  { code: "notifications-worker", body: "Notification rules, channels and delivery for the whole platform." },
  { code: "webhooks-worker", body: "Outbound webhook endpoints, subscriptions and delivery attempts, with signed payloads." },
  { code: "billing-worker", body: "Plans, checkout, entitlements. Private by construction — reachable only over a service binding, never from the edge." },
  { code: "metering-worker", body: "Usage recording and quota checks behind the entitlement gates." },
  { code: "config-worker", body: "The read surface for configuration, secrets and feature flags." },
  { code: "integrations-worker", body: "Provider connections, the GitHub App installation, the inbound delivery inbox, and the repo-scoped token broker." },
  { code: "admin-worker", body: "Internal support and administration diagnostics — every call audited." },
];

const PUBLIC_SURFACE: CompItem[] = [
  { code: "api-edge", body: "The single public API: actor resolution, idempotent replay, rate limiting, and a typed facade per bounded context." },
  { code: "web-console-next", body: "The Next.js console on Workers and Static Assets, deployed per environment behind your domain." },
];

const SHARED_PACKAGES: CompItem[] = [
  { code: "contracts", body: "Wire types and schemas. Every worker, the SDK and the console read the same file." },
  { code: "db", body: "Schema, repositories and the migration set, one module per bounded context." },
  { code: "shared", body: "Cross-cutting runtime helpers shared by every Worker." },
  { code: "policy-engine", body: "The authorization engine, the predicate evaluator for secret conditions and flag targeting, and deterministic flag bucketing." },
  { code: "sdk", body: "Runtime-agnostic TypeScript SDK for the control-plane API." },
  { code: "cli", body: "First-class CLI over the same API, sharing the SDK's types." },
  { code: "notifications-client", body: "Typed client for emitting notifications from any context." },
  { code: "webhook-verifier", body: "Signature verification, published for your customers to use." },
  { code: "testing", body: "Shared fixtures and harnesses the per-context test packages build on." },
];

const TEST_PACKAGES = [
  "admin-worker-tests",
  "api-edge-tests",
  "billing-worker-tests",
  "config-worker-tests",
  "contracts-tests",
  "db-tests",
  "identity-worker-tests",
  "integrations-worker-tests",
  "membership-worker-tests",
  "metering-worker-tests",
  "notifications-client-tests",
  "notifications-worker-tests",
  "policy-engine-tests",
  "policy-worker-tests",
  "projects-worker-tests",
  "web-console-next-tests",
];

const SHARED_ARC_HEADS = {
  arc1: { kicker: "ARC 01", title: "The repository baseline", body: "Before anything can be built there has to be somewhere to build it, and something that knows how. These two phases create the repository and land the shared foundation every later component compiles against." },
  arc2: { kicker: "ARC 02", title: "The infrastructure baseline", body: "The data plane arrives as components with the same lifecycle as your code — planned on the pull request, applied on merge, with credentials brokered per run rather than parked in a secret store." },
  arc3: { kicker: "ARC 03", title: "The product surface", body: "The part your customers touch: the bounded contexts, the single public API in front of them, and the console. Each phase deploys to stage and prod and proves the result over HTTP before the next begins." },
  arc4: { kicker: "ARC 04", title: "Domain and documented state", body: "The last arc turns a running deployment into an operable one: your domain in front of it, and a written record of what is live — generated from what was actually probed, not from what was intended." },
};

export const BASELINES: Record<"lumen" | "cirrus", BaselineData> = {
  lumen: {
    slug: "lumen",
    name: "Lumen",
    metaDescription:
      "Thirteen Workers — twelve bounded contexts behind one edge API — a Next.js console, a Terraform data plane on Postgres, migrations that plan before they apply, and CI that reconverges the whole platform on every merge. Built into your workspace by an agent in about 75 minutes.",
    version: "baseline-v24",
    provider: "Cloudflare + Supabase",
    buildTime: "~75 min",
    lede: "Thirteen Workers — twelve bounded contexts behind one edge API — a Next.js console, a Terraform data plane on Postgres, migrations that plan before they apply, and CI that reconverges the whole platform on every merge.",
    buildHref: "https://app.orunbase.com/start?baseline=lumen",
    repoHref: "https://github.com/sourceplane/lumen",
    repoSlug: "sourceplane/lumen",
    listingSummary: "Twelve bounded contexts behind one edge API, a Next.js console, and a Postgres data plane.",
    stackChips: ["Cloudflare Workers", "Supabase Postgres", "Hyperdrive", "Next.js 15", "Terraform", "TypeScript"],
    stats: [
      { value: "44", label: "components" },
      { value: "12", label: "bounded contexts" },
      { value: "3", label: "environments" },
      { value: "~73 minutes", label: "to live" },
    ],
    statsNote: "Measured end to end on a real instantiation into a fresh workspace, headless, from two tokens.",
    arcs: [
      {
        ...SHARED_ARC_HEADS.arc1,
        phases: [
          { n: "01", title: "Scaffold", body: "The GitHub repository, created and linked to your workspace, carrying its declared intent, its CI, its bootstrap flows, its tooling, and your product identity applied throughout.", time: "measured ~2m", verifiedBy: "The repository is pushed and workspace-linked." },
          { n: "02", title: "Foundation", body: "Nine shared packages: contracts, database, policy engine, SDK, CLI and the rest.", time: "measured ~9m", verifiedBy: "Every package's verify lane is green on the pull request and again on main." },
        ],
      },
      {
        ...SHARED_ARC_HEADS.arc2,
        phases: [
          { n: "03", title: "Infrastructure", body: "The database, the connection layer, the edge key-value namespace, and the migration component — each a Terraform or migration component with its own lane.", time: "measured ~10m", verifiedBy: "The wiring secrets are published and readable by the components that need them." },
        ],
      },
      {
        ...SHARED_ARC_HEADS.arc3,
        phases: [
          { n: "04", title: "Workers", body: "The twelve bounded-context Workers, with their service bindings and entitlement gates.", time: "measured ~31m", verifiedBy: "Convergence is green and every binding is restored." },
          { n: "05", title: "Edge", body: "The single public API surface in front of the fleet — idempotency, rate limiting, actor resolution.", time: "measured ~5m", verifiedBy: "The health endpoint answers 200 on stage and prod." },
          { n: "06", title: "Console", body: "The Next.js console on Workers and Static Assets, per environment.", time: "measured ~16m", verifiedBy: "The console and the edge both serve live." },
        ],
      },
      {
        ...SHARED_ARC_HEADS.arc4,
        phases: [
          { n: "07", title: "Domain", body: "Your custom domain, attached per environment. Optional — workers.dev URLs work without it.", verifiedBy: "Convergence is green and the zone resolves." },
          { n: "08", title: "Docs", body: "A deployment manifest and an operating contract, written into the repository.", verifiedBy: "The committed manifest matches probed reality." },
        ],
      },
    ],
    phasesFootnote: "Supabase project creation is the long pole in phase 03 — budget five to seven minutes for it.",
    componentGroups: [
      {
        title: "Data plane & migrations",
        sub: "Supabase Postgres per environment, pooled into the Workers runtime through Cloudflare Hyperdrive, with an idempotency KV namespace at the edge.",
        items: [
          { code: "supabase", body: "Provisions the stage and prod Postgres projects and publishes their credentials." },
          { code: "cloudflare-hyperdrive", body: "Pooled Postgres connectivity for the Workers runtime." },
          { code: "cloudflare-kv", body: "The KV namespace backing the edge idempotency and rate-limit stores." },
          { code: "cloudflare-domain", body: "The zone, and the custom-domain attach for each environment's console." },
          { code: "db-migrate", body: "Applies the migration set to each live environment — planned on the pull request, applied on merge." },
        ],
      },
      { title: "Bounded contexts", sub: "Twelve private Workers, each owning its own schema and reachable only over service bindings.", items: BOUNDED_CONTEXTS },
      { title: "The public surface", items: PUBLIC_SURFACE },
      { title: "Shared packages", sub: "Compiled into every Worker, so a contract change is a compile error rather than a production surprise.", items: SHARED_PACKAGES },
      { title: "Test packages", sub: "16 suites, each declared as a component beside the context it covers.", dense: TEST_PACKAGES },
    ],
    lanes: SHARED_LANES,
    pipelineCards: SHARED_PIPELINE_CARDS,
    environmentCards: SHARED_ENVIRONMENT_CARDS,
    guardrails: SHARED_GUARDRAILS,
    ctaBody: "Connect Cloudflare + Supabase, name a repository, and press one button.",
  },
  cirrus: {
    slug: "cirrus",
    name: "Cirrus",
    metaDescription:
      "Identical bounded contexts, identical console, identical guardrails — with Cloudflare D1 as the database. One provider in the loop, one consent to give, one token to rotate. Built into your workspace by an agent in about 60 minutes.",
    version: "baseline-v1",
    provider: "Cloudflare",
    buildTime: "~60 min",
    lede: "Identical bounded contexts, identical console, identical guardrails — with Cloudflare D1 as the database. One provider in the loop, one consent to give, one token to rotate.",
    buildHref: "https://app.orunbase.com/start?baseline=cirrus",
    repoHref: "https://github.com/sourceplane/cirrus",
    repoSlug: "sourceplane/cirrus",
    listingSummary: "The same fleet and console with D1 as the database — one provider, one consent, one token.",
    stackChips: ["Cloudflare Workers", "Cloudflare D1", "Cloudflare KV", "Next.js 15", "Terraform", "TypeScript"],
    stats: [
      { value: "43", label: "components" },
      { value: "12", label: "bounded contexts" },
      { value: "3", label: "environments" },
      { value: "~50–65 minutes", label: "to live" },
    ],
    statsNote: "Shorter than Lumen because there is no external database project to wait on.",
    arcs: [
      {
        ...SHARED_ARC_HEADS.arc1,
        phases: [
          { n: "01", title: "Scaffold", body: "The GitHub repository, created and linked to your workspace, carrying its declared intent, its CI, its bootstrap flows, its tooling, and your product identity applied throughout.", verifiedBy: "The repository is pushed and workspace-linked." },
          { n: "02", title: "Foundation", body: "Nine shared packages: contracts, database, policy engine, SDK, CLI and the rest.", verifiedBy: "Every package's verify lane is green on the pull request and again on main." },
        ],
      },
      {
        ...SHARED_ARC_HEADS.arc2,
        phases: [
          { n: "03", title: "Infrastructure", body: "The database, the connection layer, the edge key-value namespace, and the migration component — each a Terraform or migration component with its own lane.", verifiedBy: "The wiring secrets are published and readable by the components that need them." },
        ],
      },
      {
        ...SHARED_ARC_HEADS.arc3,
        phases: [
          { n: "04", title: "Workers", body: "The twelve bounded-context Workers, with their service bindings and entitlement gates.", verifiedBy: "Convergence is green and every binding is restored." },
          { n: "05", title: "Edge", body: "The single public API surface in front of the fleet — idempotency, rate limiting, actor resolution.", verifiedBy: "The health endpoint answers 200 on stage and prod." },
          { n: "06", title: "Console", body: "The Next.js console on Workers and Static Assets, per environment.", verifiedBy: "The console and the edge both serve live." },
        ],
      },
      {
        ...SHARED_ARC_HEADS.arc4,
        phases: [
          { n: "07", title: "Domain", body: "Your custom domain, attached per environment. Optional — workers.dev URLs work without it.", verifiedBy: "Convergence is green and the zone resolves." },
          { n: "08", title: "Docs", body: "A deployment manifest and an operating contract, written into the repository.", verifiedBy: "The committed manifest matches probed reality." },
        ],
      },
    ],
    phasesFootnote: "With no external database project to create, phase 03 is the shortest of the infrastructure phases rather than the longest.",
    componentGroups: [
      {
        title: "Data plane & migrations",
        sub: "A Cloudflare D1 database per environment plus the edge KV namespace. No second cloud account, no long-lived credentials at rest — Terraform's provider credentials are brokered per run from the workspace's Cloudflare connection.",
        items: [
          { code: "cloudflare-d1", body: "The D1 database for stage and prod." },
          { code: "cloudflare-kv", body: "The KV namespace backing the edge idempotency and rate-limit stores." },
          { code: "cloudflare-domain", body: "The zone, and the custom-domain attach for each environment's console." },
          { code: "db-migrate", body: "Applies the migration set to each live environment — planned on the pull request, applied on merge." },
        ],
      },
      { title: "Bounded contexts", sub: "Twelve private Workers, each owning its own schema and reachable only over service bindings.", items: BOUNDED_CONTEXTS },
      { title: "The public surface", items: PUBLIC_SURFACE },
      { title: "Shared packages", sub: "Compiled into every Worker, so a contract change is a compile error rather than a production surprise.", items: SHARED_PACKAGES },
      { title: "Test packages", sub: "16 suites, each declared as a component beside the context it covers.", dense: TEST_PACKAGES },
    ],
    lanes: SHARED_LANES,
    pipelineCards: SHARED_PIPELINE_CARDS,
    environmentCards: SHARED_ENVIRONMENT_CARDS,
    guardrails: SHARED_GUARDRAILS,
    ctaBody: "Connect Cloudflare, name a repository, and press one button.",
  },
};
