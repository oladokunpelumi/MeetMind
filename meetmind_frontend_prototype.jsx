import React, { useMemo, useState } from "react";
import {
  Activity,
  ArrowRight,
  Bot,
  Braces,
  Check,
  ChevronRight,
  Clipboard,
  Code2,
  Download,
  FileJson,
  FileText,
  Gauge,
  Home,
  Layers,
  MessageSquare,
  Play,
  Search,
  Settings2,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "setup", label: "Setup", icon: Layers },
  { id: "dashboard", label: "Live Chat", icon: Activity },
  { id: "rules", label: "Rules", icon: Gauge },
  { id: "notes", label: "Notes", icon: FileText },
  { id: "ask", label: "Ask History", icon: Search },
  { id: "export", label: "Export", icon: Download },
  { id: "developers", label: "Developers", icon: Code2 },
];

const chatMessages = [
  {
    id: 1,
    sender: "Maya",
    role: "Product Lead",
    text: "Did we decide whether pricing starts at $19 or $29?",
    time: "10:21",
    decision: {
      label: "Respond now",
      confidence: 87,
      trigger: "unanswered_question",
      reason: "Direct question about an unresolved pricing decision.",
      icon: Volume2,
    },
  },
  {
    id: 2,
    sender: "Tunde",
    role: "Engineering",
    text: "I think $19 works better for the free-to-paid upgrade path.",
    time: "10:22",
    decision: {
      label: "Capture note only",
      confidence: 64,
      trigger: "pricing_signal",
      reason: "Useful context, but not enough conflict to interrupt.",
      icon: FileText,
    },
  },
  {
    id: 3,
    sender: "Ada",
    role: "Design",
    text: "Let's ship Discord first and add Slack after the SDK wrapper is stable.",
    time: "10:24",
    decision: {
      label: "Capture note only",
      confidence: 78,
      trigger: "decision_detected",
      reason: "A product decision was made and should be recorded.",
      icon: FileText,
    },
  },
  {
    id: 4,
    sender: "Sam",
    role: "Growth",
    text: "Can MeetMind export action items to Markdown for standups?",
    time: "10:26",
    decision: {
      label: "Suggest response",
      confidence: 69,
      trigger: "feature_question",
      reason: "Question is relevant, but response rules require a human review below 70% confidence.",
      icon: MessageSquare,
    },
  },
  {
    id: 5,
    sender: "Maya",
    role: "Product Lead",
    text: "MeetMind, summarize what we have decided so far.",
    time: "10:29",
    decision: {
      label: "Respond now",
      confidence: 96,
      trigger: "direct_mention",
      reason: "Agent was directly invoked for a summary request.",
      icon: Volume2,
    },
  },
];

const notes = {
  summary:
    "The team aligned on a Discord-first Chat Mode MVP, with Slack following after the SDK wrapper is stable. Pricing direction leans toward a $19 entry plan, but hosted memory limits still need definition.",
  decisions: [
    "Chat Mode is the MVP focus; Meeting Mode stays future scope.",
    "Discord adapter ships first; Slack follows after SDK wrapper stability.",
    "MeetMind should explain why it spoke or stayed silent.",
  ],
  actions: [
    { owner: "Ada", task: "Draft SDK quickstart screen content", due: "Friday" },
    { owner: "Tunde", task: "Define relevance threshold states", due: "Tomorrow" },
    { owner: "Maya", task: "Confirm hosted tier limits", due: "This week" },
  ],
  openQuestions: [
    "Should the hosted free tier include persistent memory?",
    "What confidence threshold should trigger human review?",
    "Should export include source messages by default?",
  ],
};

const sdkSnippet = `import { MeetMindAgent } from '@meetmind/sdk'

const agent = new MeetMindAgent({
  mode: 'balanced',
  threshold: 70,
})

await agent.onMessage({
  user: 'Maya',
  text: 'Did we decide pricing?'
})

const decision = await agent.shouldRespond()

if (decision.should_respond) {
  await agent.respond()
}

const summary = await agent.getSummary()`;

function cx(...classes) {
  return classes.filter(Boolean).join(" ");
}

function Button({ children, variant = "primary", className = "", ...props }) {
  const variants = {
    primary: "bg-blue-600 text-white border-blue-600 hover:bg-blue-700",
    secondary: "bg-white text-neutral-900 border-neutral-200 hover:bg-neutral-50",
    quiet: "bg-transparent text-neutral-700 border-transparent hover:bg-neutral-100",
  };

  return (
    <button
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
}

function Badge({ children, tone = "neutral" }) {
  const tones = {
    neutral: "border-neutral-200 bg-white text-neutral-700",
    blue: "border-blue-200 bg-blue-50 text-blue-700",
    green: "border-green-200 bg-green-50 text-green-700",
    amber: "border-amber-200 bg-amber-50 text-amber-700",
    purple: "border-violet-200 bg-violet-50 text-violet-700",
    red: "border-red-200 bg-red-50 text-red-700",
  };

  return <span className={cx("inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold", tones[tone])}>{children}</span>;
}

function Card({ children, className = "" }) {
  return <section className={cx("rounded-2xl border border-neutral-200 bg-white", className)}>{children}</section>;
}

function SectionHeader({ eyebrow, title, description }) {
  return (
    <div className="max-w-3xl">
      {eyebrow ? <p className="mb-3 text-sm font-bold uppercase tracking-[0.18em] text-blue-700">{eyebrow}</p> : null}
      <h2 className="text-3xl font-bold tracking-tight text-neutral-950 md:text-4xl">{title}</h2>
      {description ? <p className="mt-4 text-base leading-7 text-neutral-600 md:text-lg">{description}</p> : null}
    </div>
  );
}

function AppShell({ page, setPage, children }) {
  return (
    <div className="min-h-screen bg-[#FAFAF7] text-neutral-950">
      <div className="mx-auto grid min-h-screen max-w-[1440px] grid-cols-1 lg:grid-cols-[280px_1fr]">
        <aside className="hidden border-r border-neutral-200 bg-white/70 px-5 py-6 lg:block">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-700">
              <Bot size={22} />
            </div>
            <div>
              <p className="text-lg font-bold tracking-tight">MeetMind</p>
              <p className="text-xs font-medium text-neutral-500">Participation layer</p>
            </div>
          </div>

          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => setPage(item.id)}
                  className={cx(
                    "flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-semibold transition-colors",
                    page === item.id ? "bg-blue-50 text-blue-700" : "text-neutral-600 hover:bg-neutral-100 hover:text-neutral-950"
                  )}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 rounded-2xl border border-neutral-200 bg-[#FAFAF7] p-4">
            <p className="text-sm font-bold text-neutral-950">Prototype scope</p>
            <p className="mt-2 text-sm leading-6 text-neutral-600">Front-end simulation only. Discord, Slack, and AI calls are represented with realistic mock data.</p>
          </div>
        </aside>

        <main className="min-w-0">
          <header className="sticky top-0 z-20 border-b border-neutral-200 bg-[#FAFAF7]/90 px-4 py-4 backdrop-blur md:px-8 lg:hidden">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-700">
                  <Bot size={20} />
                </div>
                <div>
                  <p className="font-bold">MeetMind</p>
                  <p className="text-xs text-neutral-500">Front-end prototype</p>
                </div>
              </div>
              <select
                className="rounded-xl border border-neutral-200 bg-white px-3 py-2 text-sm font-semibold"
                value={page}
                onChange={(event) => setPage(event.target.value)}
              >
                {navItems.map((item) => (
                  <option value={item.id} key={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
            </div>
          </header>

          <div className="px-4 py-6 md:px-8 md:py-10">{children}</div>
        </main>
      </div>
    </div>
  );
}

function HomePage({ setPage }) {
  return (
    <div className="space-y-16">
      <section className="grid items-center gap-10 py-6 lg:grid-cols-[1.05fr_0.95fr] lg:py-12">
        <div>
          <Badge tone="blue">Chat Mode MVP</Badge>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-[-0.04em] text-neutral-950 md:text-7xl">
            AI that knows when to join the conversation.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-neutral-600">
            MeetMind listens to team chats, detects relevance, responds only when useful, and turns messy discussion into decisions, actions, summaries, and exports.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button onClick={() => setPage("setup")}>Start setup <ArrowRight size={17} /></Button>
            <Button variant="secondary" onClick={() => setPage("dashboard")}>View live dashboard</Button>
          </div>
        </div>

        <Card className="overflow-hidden">
          <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-4">
            <div className="flex items-center justify-between">
              <p className="font-bold">Relevance Engine</p>
              <Badge tone="green">Evaluating</Badge>
            </div>
          </div>
          <div className="space-y-4 p-5">
            {chatMessages.slice(0, 3).map((message) => (
              <div key={message.id} className="rounded-2xl border border-neutral-200 bg-white p-4">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm font-bold">{message.sender}</p>
                    <p className="mt-1 text-sm leading-6 text-neutral-600">{message.text}</p>
                  </div>
                  <Badge tone={message.decision.label === "Respond now" ? "green" : "purple"}>{message.decision.confidence}%</Badge>
                </div>
                <div className="mt-3 flex items-center gap-2 text-sm font-semibold text-neutral-700">
                  <ChevronRight size={16} /> {message.decision.label}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["Listen", "Context buffer tracks recent messages, participants, topics, and unresolved questions."],
          ["Decide", "Every message gets a relevance decision with a confidence score and plain-language reason."],
          ["Remember", "MeetMind captures summaries, decisions, action items, and open questions while the chat continues."],
        ].map(([title, description]) => (
          <Card key={title} className="p-6">
            <p className="text-xl font-bold">{title}</p>
            <p className="mt-3 leading-7 text-neutral-600">{description}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <SectionHeader
            eyebrow="Core product logic"
            title="The main product moment is not the answer. It is the decision before the answer."
            description="The prototype focuses on the chain that makes MeetMind different: message comes in, context updates, relevance is evaluated, the agent either speaks, suggests, captures a note, or stays silent."
          />
        </div>
        <Card className="p-5">
          {[
            "Message enters chat",
            "Context window updates",
            "Relevance engine evaluates",
            "Response rule checks threshold",
            "Agent speaks, suggests, captures note, or stays silent",
            "Structured notes and export stay current",
          ].map((step, index) => (
            <div key={step} className="flex gap-4 border-b border-neutral-200 py-4 last:border-b-0">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-blue-200 bg-blue-50 text-sm font-bold text-blue-700">{index + 1}</div>
              <p className="font-semibold leading-8">{step}</p>
            </div>
          ))}
        </Card>
      </section>
    </div>
  );
}

function SetupPage({ setPage }) {
  const [platform, setPlatform] = useState("Discord");
  const [mode, setMode] = useState("Balanced");

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="First-time setup"
        title="Connect MeetMind to a team conversation."
        description="This simulated onboarding flow proves the product can support hosted usage and developer-led integration without mixing both paths into one confusing setup."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-lg font-bold">1. Choose how to start</p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              {[
                { title: "Use hosted agent", description: "Fast path for teams that want MeetMind running inside a workspace." },
                { title: "Run open-source SDK", description: "Developer path for products that need custom agent behavior." },
              ].map((item, index) => (
                <button key={item.title} className={cx("rounded-2xl border p-5 text-left transition-colors", index === 0 ? "border-blue-300 bg-blue-50" : "border-neutral-200 bg-white hover:bg-neutral-50")}>
                  <p className="font-bold">{item.title}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{item.description}</p>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-lg font-bold">2. Pick an adapter</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {["Discord", "Slack", "Custom Chat"].map((item) => (
                <button
                  key={item}
                  onClick={() => setPlatform(item)}
                  className={cx("rounded-2xl border p-5 text-left transition-colors", platform === item ? "border-blue-300 bg-blue-50" : "border-neutral-200 bg-white hover:bg-neutral-50")}
                >
                  <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-neutral-200 bg-white">
                    <MessageSquare size={18} />
                  </div>
                  <p className="font-bold">{item}</p>
                  <p className="mt-2 text-sm text-neutral-500">{item === "Discord" ? "Recommended MVP adapter" : "Available in prototype"}</p>
                </button>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-lg font-bold">3. Select response behavior</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                ["Quiet", "Only respond to direct mentions."],
                ["Balanced", "Respond to mentions and high-confidence questions."],
                ["Active", "Suggest responses more often for review."],
              ].map(([title, description]) => (
                <button
                  key={title}
                  onClick={() => setMode(title)}
                  className={cx("rounded-2xl border p-5 text-left transition-colors", mode === title ? "border-blue-300 bg-blue-50" : "border-neutral-200 bg-white hover:bg-neutral-50")}
                >
                  <p className="font-bold">{title}</p>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">{description}</p>
                </button>
              ))}
            </div>
          </Card>
        </div>

        <Card className="h-fit p-6">
          <p className="text-lg font-bold">Setup summary</p>
          <div className="mt-5 space-y-4">
            <SummaryRow label="Mode" value="Hosted agent" />
            <SummaryRow label="Adapter" value={platform} />
            <SummaryRow label="Behavior" value={mode} />
            <SummaryRow label="Threshold" value={mode === "Quiet" ? "85%" : mode === "Balanced" ? "70%" : "55%"} />
          </div>
          <div className="mt-6 rounded-2xl border border-green-200 bg-green-50 p-4 text-sm leading-6 text-green-800">
            MeetMind will join as a visible agent and explain why it responds or stays silent.
          </div>
          <Button className="mt-6 w-full" onClick={() => setPage("dashboard")}>Finish setup <ArrowRight size={17} /></Button>
        </Card>
      </div>
    </div>
  );
}

function SummaryRow({ label, value }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-neutral-200 pb-3 last:border-b-0">
      <span className="text-sm font-medium text-neutral-500">{label}</span>
      <span className="text-sm font-bold text-neutral-950">{value}</span>
    </div>
  );
}

function DashboardPage() {
  const [selectedId, setSelectedId] = useState(1);
  const selected = chatMessages.find((message) => message.id === selectedId) || chatMessages[0];
  const DecisionIcon = selected.decision.icon;

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <SectionHeader
          eyebrow="Live conversation"
          title="Watch MeetMind think before it speaks."
          description="The dashboard makes silence visible. Users can see that the agent is listening, evaluating, and following response rules."
        />
        <Badge tone="green">Agent listening</Badge>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_390px]">
        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-5 py-4">
            <div>
              <p className="font-bold"># product-mvp</p>
              <p className="text-sm text-neutral-500">5 participants · Context window: last 50 messages</p>
            </div>
            <Badge tone="blue">Evaluating in real time</Badge>
          </div>
          <div className="divide-y divide-neutral-200">
            {chatMessages.map((message) => (
              <button
                key={message.id}
                onClick={() => setSelectedId(message.id)}
                className={cx("block w-full p-5 text-left transition-colors", selectedId === message.id ? "bg-blue-50" : "bg-white hover:bg-neutral-50")}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="font-bold">{message.sender}</p>
                      <span className="text-sm text-neutral-500">{message.role}</span>
                      <span className="text-sm text-neutral-400">{message.time}</span>
                    </div>
                    <p className="mt-2 leading-7 text-neutral-700">{message.text}</p>
                  </div>
                  <Badge tone={message.decision.label === "Respond now" ? "green" : message.decision.label === "Suggest response" ? "amber" : "purple"}>{message.decision.label}</Badge>
                </div>
              </button>
            ))}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-blue-200 bg-blue-50 text-blue-700">
                  <DecisionIcon size={21} />
                </div>
                <div>
                  <p className="font-bold">Relevance decision</p>
                  <p className="text-sm text-neutral-500">Message #{selected.id}</p>
                </div>
              </div>
              <Badge tone={selected.decision.confidence >= 70 ? "green" : selected.decision.confidence >= 40 ? "amber" : "neutral"}>{selected.decision.confidence}%</Badge>
            </div>

            <div className="mt-6">
              <div className="h-3 overflow-hidden rounded-full bg-neutral-100">
                <div className="h-full rounded-full bg-blue-600" style={{ width: `${selected.decision.confidence}%` }} />
              </div>
              <div className="mt-3 flex justify-between text-xs font-semibold text-neutral-500">
                <span>Silent</span>
                <span>Suggest</span>
                <span>Respond</span>
              </div>
            </div>

            <div className="mt-6 space-y-4">
              <SummaryRow label="Decision" value={selected.decision.label} />
              <SummaryRow label="Trigger" value={selected.decision.trigger} />
            </div>

            <div className="mt-6 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
              <p className="text-sm font-bold text-neutral-950">Reason</p>
              <p className="mt-2 text-sm leading-6 text-neutral-600">{selected.decision.reason}</p>
            </div>
          </Card>

          <Card className="p-6">
            <p className="font-bold">Notes updating</p>
            <div className="mt-4 space-y-3">
              <MiniNote tone="green" label="Decision captured" text="Discord adapter ships first." />
              <MiniNote tone="blue" label="Summary updated" text="Pricing discussion added." />
              <MiniNote tone="amber" label="Open question" text="Persistent memory limits unresolved." />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

function MiniNote({ tone, label, text }) {
  return (
    <div className="rounded-2xl border border-neutral-200 bg-white p-4">
      <Badge tone={tone}>{label}</Badge>
      <p className="mt-3 text-sm leading-6 text-neutral-600">{text}</p>
    </div>
  );
}

function RulesPage() {
  const [mode, setMode] = useState("Balanced");
  const [threshold, setThreshold] = useState(70);
  const [mention, setMention] = useState(true);
  const [unanswered, setUnanswered] = useState(true);
  const [decisionConflict, setDecisionConflict] = useState(false);

  const sampleDecision = threshold <= 69 ? "Suggest response" : "Stay silent until direct mention or stronger signal";

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Response rules"
        title="Control how often the AI speaks."
        description="MeetMind should feel calm by default. The rules page gives admins a clear way to adjust participation without tuning technical prompts."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_390px]">
        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-lg font-bold">Response mode</p>
            <div className="mt-5 grid gap-4 md:grid-cols-3">
              {[
                { title: "Quiet", icon: VolumeX, description: "Direct mentions only." },
                { title: "Balanced", icon: Gauge, description: "High-signal questions and mentions." },
                { title: "Active", icon: Volume2, description: "More suggestions for review." },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.title}
                    onClick={() => setMode(item.title)}
                    className={cx("rounded-2xl border p-5 text-left transition-colors", mode === item.title ? "border-blue-300 bg-blue-50" : "border-neutral-200 bg-white hover:bg-neutral-50")}
                  >
                    <Icon size={22} />
                    <p className="mt-4 font-bold">{item.title}</p>
                    <p className="mt-2 text-sm leading-6 text-neutral-600">{item.description}</p>
                  </button>
                );
              })}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between gap-4">
              <p className="text-lg font-bold">Confidence threshold</p>
              <Badge tone="blue">{threshold}%</Badge>
            </div>
            <input
              type="range"
              min="30"
              max="95"
              value={threshold}
              onChange={(event) => setThreshold(Number(event.target.value))}
              className="mt-6 w-full accent-blue-600"
            />
            <div className="mt-3 flex justify-between text-xs font-semibold text-neutral-500">
              <span>More active</span>
              <span>Balanced</span>
              <span>Very quiet</span>
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-lg font-bold">Trigger rules</p>
            <div className="mt-5 space-y-3">
              <ToggleRow label="Direct mention" description="Always respond when users mention MeetMind." checked={mention} setChecked={setMention} />
              <ToggleRow label="Unanswered question" description="Respond when a clear question remains unanswered." checked={unanswered} setChecked={setUnanswered} />
              <ToggleRow label="Decision conflict" description="Suggest clarification when two decisions conflict." checked={decisionConflict} setChecked={setDecisionConflict} />
            </div>
          </Card>
        </div>

        <Card className="h-fit p-6">
          <p className="text-lg font-bold">Rule preview</p>
          <div className="mt-5 rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
            <p className="text-sm font-bold">Sample message</p>
            <p className="mt-2 text-sm leading-6 text-neutral-600">“Can MeetMind export action items to Markdown for standups?”</p>
          </div>
          <div className="mt-4 rounded-2xl border border-blue-200 bg-blue-50 p-4">
            <p className="text-sm font-bold text-blue-900">Expected behavior</p>
            <p className="mt-2 text-sm leading-6 text-blue-800">{sampleDecision}</p>
          </div>
          <div className="mt-5 space-y-4">
            <SummaryRow label="Mode" value={mode} />
            <SummaryRow label="Direct mention" value={mention ? "On" : "Off"} />
            <SummaryRow label="Unanswered" value={unanswered ? "On" : "Off"} />
            <SummaryRow label="Decision conflict" value={decisionConflict ? "On" : "Off"} />
          </div>
        </Card>
      </div>
    </div>
  );
}

function ToggleRow({ label, description, checked, setChecked }) {
  return (
    <button
      onClick={() => setChecked(!checked)}
      className="flex w-full items-center justify-between gap-5 rounded-2xl border border-neutral-200 bg-white p-4 text-left hover:bg-neutral-50"
    >
      <span>
        <span className="block font-bold">{label}</span>
        <span className="mt-1 block text-sm leading-6 text-neutral-600">{description}</span>
      </span>
      <span className={cx("flex h-7 w-12 items-center rounded-full border p-1 transition-colors", checked ? "border-blue-600 bg-blue-600" : "border-neutral-300 bg-neutral-100")}>
        <span className={cx("h-5 w-5 rounded-full bg-white transition-transform", checked ? "translate-x-5" : "translate-x-0")} />
      </span>
    </button>
  );
}

function NotesPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Structured notes"
        title="Turn live chat into decisions, actions, and open questions."
        description="This page proves MeetMind is useful even when it does not speak. The agent quietly structures knowledge in the background."
      />

      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <Sparkles className="text-blue-700" size={22} />
            <p className="text-lg font-bold">Summary</p>
          </div>
          <p className="mt-4 text-lg leading-8 text-neutral-700">{notes.summary}</p>
        </Card>

        <Card className="p-6">
          <p className="text-lg font-bold">Open questions</p>
          <div className="mt-4 space-y-3">
            {notes.openQuestions.map((question) => (
              <div key={question} className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold leading-6 text-amber-900">
                {question}
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="p-6">
          <p className="text-lg font-bold">Decision log</p>
          <div className="mt-5 space-y-3">
            {notes.decisions.map((decision) => (
              <div key={decision} className="flex gap-3 rounded-2xl border border-neutral-200 bg-white p-4">
                <Check className="mt-0.5 shrink-0 text-green-700" size={18} />
                <p className="text-sm font-semibold leading-6 text-neutral-700">{decision}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <p className="text-lg font-bold">Action items</p>
          <div className="mt-5 space-y-3">
            {notes.actions.map((item) => (
              <div key={item.task} className="rounded-2xl border border-neutral-200 bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-bold">{item.owner}</p>
                  <Badge tone="blue">{item.due}</Badge>
                </div>
                <p className="mt-2 text-sm leading-6 text-neutral-600">{item.task}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function AskPage() {
  const [question, setQuestion] = useState("What did we decide about adapters?");
  const answer = useMemo(() => {
    if (question.toLowerCase().includes("pricing")) return "The team leaned toward a $19 entry plan, but final hosted tier limits still need confirmation.";
    if (question.toLowerCase().includes("export")) return "MeetMind should support Markdown, JSON, and copy-to-clipboard exports for summaries, decisions, and action items.";
    return "The team decided to ship the Discord adapter first. Slack is planned after the SDK wrapper is stable.";
  }, [question]);

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Ask history"
        title="Query the conversation after it happens."
        description="MeetMind should support practical follow-up questions, not just static summaries. This screen models the post-conversation knowledge layer."
      />

      <Card className="p-6">
        <label className="text-sm font-bold text-neutral-700" htmlFor="question">Ask MeetMind</label>
        <div className="mt-3 flex flex-col gap-3 md:flex-row">
          <input
            id="question"
            value={question}
            onChange={(event) => setQuestion(event.target.value)}
            className="min-h-12 flex-1 rounded-xl border border-neutral-200 bg-white px-4 text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
          />
          <Button>Ask <ArrowRight size={17} /></Button>
        </div>
        <div className="mt-5 flex flex-wrap gap-2">
          {["What did we decide about adapters?", "What were the pricing notes?", "What export formats are needed?"].map((sample) => (
            <button key={sample} onClick={() => setQuestion(sample)} className="rounded-full border border-neutral-200 bg-white px-3 py-1.5 text-sm font-semibold text-neutral-600 hover:bg-neutral-50">
              {sample}
            </button>
          ))}
        </div>
      </Card>

      <div className="grid gap-6 lg:grid-cols-[1fr_360px]">
        <Card className="p-6">
          <div className="flex items-center gap-3">
            <Bot className="text-blue-700" size={22} />
            <p className="text-lg font-bold">Answer</p>
          </div>
          <p className="mt-4 text-xl leading-9 text-neutral-800">{answer}</p>
        </Card>

        <Card className="p-6">
          <p className="text-lg font-bold">Source context</p>
          <div className="mt-4 space-y-3">
            {chatMessages.slice(1, 4).map((message) => (
              <div key={message.id} className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4">
                <p className="text-sm font-bold">{message.sender}</p>
                <p className="mt-1 text-sm leading-6 text-neutral-600">{message.text}</p>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

function ExportPage() {
  const [format, setFormat] = useState("Markdown");
  const [copied, setCopied] = useState(false);

  const markdown = `# MeetMind Conversation Summary

## Summary
${notes.summary}

## Decisions
${notes.decisions.map((item) => `- ${item}`).join("\n")}

## Action Items
${notes.actions.map((item) => `- ${item.owner}: ${item.task} (${item.due})`).join("\n")}

## Open Questions
${notes.openQuestions.map((item) => `- ${item}`).join("\n")}`;

  const json = JSON.stringify(notes, null, 2);
  const exportText = format === "Markdown" ? markdown : json;

  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Export center"
        title="Package the conversation into usable output."
        description="The MVP export flow should support Markdown, JSON, and copy-to-clipboard behavior. This makes MeetMind useful for standups, docs, and developer workflows."
      />

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit p-6">
          <p className="text-lg font-bold">Format</p>
          <div className="mt-5 space-y-3">
            {[
              { label: "Markdown", icon: FileText },
              { label: "JSON", icon: FileJson },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.label}
                  onClick={() => setFormat(item.label)}
                  className={cx("flex w-full items-center gap-3 rounded-2xl border p-4 text-left font-bold transition-colors", format === item.label ? "border-blue-300 bg-blue-50 text-blue-800" : "border-neutral-200 bg-white hover:bg-neutral-50")}
                >
                  <Icon size={18} />
                  {item.label}
                </button>
              );
            })}
          </div>

          <Button
            className="mt-6 w-full"
            onClick={() => {
              navigator.clipboard?.writeText(exportText);
              setCopied(true);
              window.setTimeout(() => setCopied(false), 1600);
            }}
          >
            <Clipboard size={17} /> {copied ? "Copied" : "Copy export"}
          </Button>
        </Card>

        <Card className="overflow-hidden">
          <div className="flex items-center justify-between border-b border-neutral-200 bg-neutral-50 px-5 py-4">
            <p className="font-bold">Preview</p>
            {copied ? <Badge tone="green">Copied to clipboard</Badge> : <Badge tone="blue">{format}</Badge>}
          </div>
          <pre className="max-h-[640px] overflow-auto p-5 text-sm leading-7 text-neutral-800">
            <code>{exportText}</code>
          </pre>
        </Card>
      </div>
    </div>
  );
}

function DevelopersPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Developer experience"
        title="MeetMind is an integration layer, not only a dashboard."
        description="The SDK/API page proves the open-source product strategy. Developers should understand how to install, process messages, check relevance, respond, and retrieve summaries."
      />

      <div className="grid gap-6 lg:grid-cols-[1fr_0.85fr]">
        <Card className="overflow-hidden">
          <div className="border-b border-neutral-200 bg-neutral-50 px-5 py-4">
            <p className="font-bold">SDK quickstart</p>
          </div>
          <pre className="overflow-auto p-5 text-sm leading-7 text-neutral-800">
            <code>{sdkSnippet}</code>
          </pre>
        </Card>

        <div className="space-y-6">
          <Card className="p-6">
            <p className="text-lg font-bold">Install</p>
            <div className="mt-4 rounded-2xl border border-neutral-200 bg-neutral-950 p-4 font-mono text-sm text-white">
              npm install @meetmind/sdk
            </div>
          </Card>

          <Card className="p-6">
            <p className="text-lg font-bold">Core endpoints</p>
            <div className="mt-4 space-y-3">
              {["POST /process-message", "POST /should-respond", "GET /summary", "POST /export"].map((endpoint) => (
                <div key={endpoint} className="flex items-center gap-3 rounded-2xl border border-neutral-200 bg-white p-4">
                  <Braces size={18} className="text-blue-700" />
                  <p className="font-mono text-sm font-bold">{endpoint}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          ["agent-core", "Relevance decisions, summaries, and context buffer."],
          ["sdk", "Developer wrapper for message processing and exports."],
          ["examples", "Discord bot first, Slack and custom chat later."],
        ].map(([title, description]) => (
          <Card key={title} className="p-6">
            <p className="font-mono text-lg font-bold">/{title}</p>
            <p className="mt-3 leading-7 text-neutral-600">{description}</p>
          </Card>
        ))}
      </section>
    </div>
  );
}

function PricingPage() {
  return (
    <div className="space-y-8">
      <SectionHeader
        eyebrow="Hosted platform"
        title="A simple hosted path for teams, with open-source at the center."
        description="Pricing exists to show product strategy, not to distract from the MVP. Keep the free tier clear and the paid tier tied to limits, speed, memory, and private deployments."
      />
      <div className="grid gap-6 md:grid-cols-3">
        {[
          ["Open Source", "$0", "Run locally, inspect the agent, and build custom adapters."],
          ["Hosted Free", "$0", "Limited messages, basic summaries, and shared infrastructure."],
          ["Hosted Pro", "$19", "Higher limits, faster response, persistent memory, private deployment options."],
        ].map(([name, price, description]) => (
          <Card key={name} className="p-6">
            <p className="text-lg font-bold">{name}</p>
            <p className="mt-4 text-4xl font-bold tracking-tight">{price}</p>
            <p className="mt-4 leading-7 text-neutral-600">{description}</p>
            <Button variant={name === "Hosted Pro" ? "primary" : "secondary"} className="mt-6 w-full">Select plan</Button>
          </Card>
        ))}
      </div>
    </div>
  );
}

export default function MeetMindPrototype() {
  const [page, setPage] = useState("home");

  const pages = {
    home: <HomePage setPage={setPage} />,
    setup: <SetupPage setPage={setPage} />,
    dashboard: <DashboardPage />,
    rules: <RulesPage />,
    notes: <NotesPage />,
    ask: <AskPage />,
    export: <ExportPage />,
    developers: <DevelopersPage />,
    pricing: <PricingPage />,
  };

  return <AppShell page={page} setPage={setPage}>{pages[page] || pages.home}</AppShell>;
}
