import profile from '../../data/profile'
import Reveal from '../ui/Reveal'
import SectionHeading from '../ui/SectionHeading'
import { ArrowUpRight } from '../ui/Icons'

function ProjectCard({ project }) {
  const content = (
    <>
      <div className="relative overflow-hidden border-b border-line">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
        <span className="text-stroke pointer-events-none absolute top-3 right-4 font-display text-5xl leading-none select-none" aria-hidden="true">
          {project.number}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex items-center gap-2.5">
          <span className="h-1 w-1 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-[10px] tracking-[0.12em] text-muted uppercase">{project.type}</span>
        </div>

        <h3 className="mt-3 text-xl font-semibold tracking-[-0.03em] sm:text-2xl">{project.title}</h3>
        <p className="mt-3 text-[13px] leading-relaxed text-muted">{project.description}</p>

        <div className="mt-5 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span key={tag} className="rounded-full bg-accent-soft px-2.5 py-1 text-[10px] font-medium text-fg">
              {tag}
            </span>
          ))}
        </div>

        {project.link && (
          <span className="mt-6 inline-flex items-center gap-1.5 text-[12px] font-semibold text-accent">
            Lihat proyek
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </span>
        )}
      </div>
    </>
  )

  const cardClass =
    'group flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-card backdrop-blur-sm transition-colors duration-300 hover:border-accent/40'

  if (project.link) {
    return (
      <a href={project.link} target="_blank" rel="noreferrer" className={cardClass}>
        {content}
      </a>
    )
  }

  return <article className={cardClass}>{content}</article>
}

export default function Projects() {
  return (
    <section id="projects" className="relative border-t border-line py-24 sm:py-32">
      <div className="glow-blob pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full opacity-60" aria-hidden="true" />

      <div className="container-page relative">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="02 — Proyek"
            title={
              <>
                Karya yang sudah
                <br />
                <span className="font-display font-normal text-accent italic">berjalan di dunia nyata.</span>
              </>
            }
            description="Sebagian proyek yang saya rancang dan bangun — dari platform hukum, sistem operasional, toko daring, hingga portofolio kreatif."
          />
          <Reveal delay={0.15} className="shrink-0">
            <div className="flex items-center gap-3 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
              <span className="h-px w-10 bg-line" aria-hidden="true" />
              05 proyek pilihan
            </div>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {profile.projects.map((project, index) => (
            <Reveal key={project.id} delay={(index % 2) * 0.08} className="h-full">
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
