
import { Code2, Database, HeartPulse, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const groups = [
  {
    icon: Database,
    label: 'Analytics',
    tools: ['SQL', 'R', 'Power BI', 'Excel'],
  },
  {
    icon: HeartPulse,
    label: 'Healthcare Administration',
    tools: ['Health Systems Administration', 'Credentialing & Privileging', 'Health Informatics', 'Healthcare Operations'],
  },
  {
    icon: Code2,
    label: 'Program Analysis',
    tools: ['Performance-Based Compensation', 'Market Research', 'Executive Reporting', 'Process Improvement'],
  },
  {
    icon: Sparkles,
    label: 'Research Interests',
    tools: ['Population Health', 'Health Equity', 'Healthcare Delivery'],
  },
]

export function Technology() {
  return (
    <section id="tools" aria-labelledby="tools-title" className="border-y border-border bg-muted/50 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <SectionHeading index="04" eyebrow="Expertise" title="Areas of Focus" id="tools-title" />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {groups.map((group, i) => (
            <Reveal key={group.label} delay={i * 100} className="h-full">
              <article className="h-full rounded-xl border border-border bg-card p-6">
                <div className="mb-4 flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground">
                  <group.icon className="size-5" aria-hidden="true" />
                </div>
                <h3 className="mb-4 font-semibold tracking-tight">{group.label}</h3>
                <ul className="flex flex-wrap gap-2">
                  {group.tools.map((tool) => (
                    <li key={tool} className="rounded-full border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">
                      {tool}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
