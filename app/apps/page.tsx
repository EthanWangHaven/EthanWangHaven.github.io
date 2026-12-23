import { ArrowUpRight, Smartphone } from "lucide-react"

export const metadata = {
  title: "Apps",
  description: "我开发的软件与 App",
}

interface AppShowcase {
  name: string
  description: string
  href: string
  tags: string[]
  icon: typeof Smartphone
}

const apps: AppShowcase[] = [
  {
    name: "Pocket Agents",
    description:
      "把电脑上的 AI 装进口袋。在手机上继续 Claude Code、Codex、DeepSeek Harness 等 AI 工具和真实终端，离开电脑，任务照常运行。",
    href: "/apps/pocket-agents/index.html#top",
    tags: ["Mobile App", "AI Agents", "Open Source"],
    icon: Smartphone,
  },
]

export default function AppsPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-12 md:py-16">
      <h1 className="mb-2 text-2xl font-bold md:text-3xl">Apps</h1>
      <p className="mb-8 text-sm text-[var(--text-light)]">
        我开发的软件与 App
      </p>

      <div className="flex flex-col gap-4">
        {apps.map((app) => {
          const Icon = app.icon

          return (
            <a
              key={app.name}
              href={app.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block w-full rounded-[var(--radius)] border border-[var(--glass-border)] transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] hover:-translate-y-1 hover:border-[var(--accent)]"
              style={{
                background: "var(--glass-bg)",
                backdropFilter: "blur(12px)",
                WebkitBackdropFilter: "blur(12px)",
                boxShadow: "var(--shadow)",
              }}
            >
              <article className="flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex min-w-0 items-start gap-4">
                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent-light)] text-[var(--accent-dark)]">
                    <Icon size={26} />
                  </div>
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold transition-colors group-hover:text-[var(--accent)]">
                        {app.name}
                      </h2>
                      <span className="rounded-full bg-[var(--accent-light)] px-2.5 py-0.5 text-xs font-medium text-[var(--accent-dark)]">
                        App
                      </span>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--text-light)]">
                      {app.description}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {app.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-[var(--glass-border)] px-2.5 py-0.5 text-xs text-[var(--text-muted)]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
                <span className="flex shrink-0 items-center gap-1.5 self-end text-sm font-medium text-[var(--accent-dark)] transition-colors group-hover:text-[var(--accent)] sm:self-auto">
                  查看宣传页
                  <ArrowUpRight
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </article>
            </a>
          )
        })}
      </div>
    </div>
  )
}