
import { Activity, BarChart3, Sparkles, Workflow } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { SectionHeading } from '@/components/section-heading'

const focusAreas = [
  {
    icon: Activity,
    title: 'Healthcare Operations',
    description:
      'Federal healthcare administration, medical staff programs, credentialing, privileging, and health informatics.',
  },
  {
    icon: Workflow,
    title: 'Management Analysis',
    description:
      'Program analysis, performance-based compensation, market research, executive reporting, and process improvement.',
  },
  {
    icon: BarChart3,
    title: 'Workforce Analytics',
    description:
      'SQL, R, Power BI, Excel, data visualization, dashboards, and analytical reporting.',
  },
  {
    icon: Sparkles,
    title: 'Health Equity & Research',
    description:
      'Applying technology and analytical methods to healthcare challenges, population health, and health equity.',
  },
]

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <div>
            <SectionHeading index="01" eyebrow="About" title="What I Do" id="about-title" className="mb-6 md:mb-6" />
            <p className="leading-relaxed text-pretty text-muted-foreground">
              I am a healthcare administration and data analytics professional focused on advancing healthcare delivery through data-informed decisions. As a Medical Administrative Specialist in the Office of the Chief of Staff at the Veterans Health Administration, I support executive operations and medical staff programs, including the Medical Staff Market Pay Program for 438+ physicians and dentists. My work includes performance-based compensation initiatives, market research, executive reports, dashboards, tracking tools, and SharePoint resources. My federal healthcare experience spans health systems administration, credentialing and privileging, health informatics, program analysis, and healthcare operations. I use SQL, R, Power BI, Excel, data visualization, and analytical reporting, and I am interested in applying technology and research to population health and health equity.
            </p>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2">
            {focusAreas.map((area, i) => (
              <li key={area.title}>
                <Reveal delay={i * 80} className="h-full">
                  <article className="group h-full rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5">
                    <div className="mb-5 flex size-10 items-center justify-center rounded-lg bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <area.icon className="size-5" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 font-semibold tracking-tight">{area.title}</h3>
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {area.description}
                    </p>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
