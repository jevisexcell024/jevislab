import { ArrowRight, Check } from 'lucide-react'
import {
  teamIntro,
  teamNotes,
  teamRoles,
  type TeamNote,
  type TeamRole,
} from '../content/team'
import TeamPortrait from './TeamPortrait'

const cardBase = 'relative min-h-[220px] overflow-hidden rounded-card'

function PhotoCard({ member, className = '' }: { member: TeamRole; className?: string }) {
  return (
    <article data-tilt="8" className={`${cardBase} bg-sand ${className}`}>
      {member.image ? (
        <img src={member.image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <TeamPortrait variant={member.portrait} />
      )}
      <div className="absolute bottom-3 left-3 flex max-w-[calc(100%-24px)] items-center gap-3 rounded-chip bg-white py-2 pl-3 pr-2.5">
        <div className="min-w-0">
          <h3 className="text-sm font-bold leading-tight text-black">{member.role}</h3>
          <p className="truncate text-xs font-medium leading-tight text-stone">{member.focus}</p>
        </div>
        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
          <Check size={14} strokeWidth={2} aria-hidden="true" />
        </span>
      </div>
    </article>
  )
}

function NoteCard({
  note,
  tone,
  decor,
  large = false,
  className = '',
}: {
  note: TeamNote
  tone: string
  decor?: 'circle' | 'arcs'
  large?: boolean
  className?: string
}) {
  return (
    <article data-tilt="8" className={`${cardBase} flex flex-col justify-between gap-6 p-5 ${tone} ${className}`}>
      {decor === 'circle' && (
        <svg viewBox="0 0 100 100" className="absolute -right-6 -top-10 h-40 w-40" aria-hidden="true">
          <circle cx="50" cy="50" r="50" fill="#AEB6BD" />
        </svg>
      )}
      {decor === 'arcs' && (
        <svg viewBox="0 0 120 120" className="absolute -right-10 -top-10 h-40 w-40" aria-hidden="true">
          <circle cx="60" cy="60" r="56" fill="none" stroke="#D9DDE1" strokeWidth="7" />
          <circle cx="60" cy="60" r="38" fill="none" stroke="#D9DDE1" strokeWidth="7" />
          <circle cx="60" cy="60" r="20" fill="none" stroke="#D9DDE1" strokeWidth="7" />
        </svg>
      )}
      {note.title ? (
        <h3 className="relative text-xl font-medium leading-tight tracking-[-0.02em]">{note.title}</h3>
      ) : (
        <span aria-hidden="true" />
      )}
      <p
        className={`relative font-medium leading-snug ${large ? 'text-lg tracking-[-0.01em]' : 'text-sm text-ink'}`}
      >
        {note.text}
      </p>
    </article>
  )
}

export default function Team() {
  return (
    <section id="team" aria-labelledby="team-heading" className="bg-cream font-soft text-black">
      <div className="wrap pb-16 pt-24">
        <div className="flex flex-wrap gap-x-12 gap-y-12 lg:min-h-[560px]">
          <div className="flex basis-[min(100%,300px)] grow flex-col justify-between gap-12">
            <h2
              id="team-heading"
              className="text-balance text-[clamp(2.5rem,4.6vw,4rem)] font-medium leading-[1.08] tracking-[-0.035em]"
            >
              {teamIntro.heading}
            </h2>
            <div>
              <p className="max-w-[24rem] text-sm font-medium leading-relaxed text-ink">{teamIntro.text}</p>
              <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-4">
                <a
                  href={teamIntro.cta.href}
                  className="inline-flex min-h-[56px] items-center gap-4 rounded-pill bg-black py-2 pl-6 pr-2 text-base font-semibold text-white transition-colors duration-150 hover:bg-ink focus-visible:outline-black"
                >
                  {teamIntro.cta.label}
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-black">
                    <ArrowRight size={20} strokeWidth={2} aria-hidden="true" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <div className="flex basis-[min(100%,620px)] grow-[2] flex-wrap gap-3">
            <div className="flex basis-[min(100%,180px)] grow-[1.2] flex-col gap-3">
              <PhotoCard member={teamRoles.engineering} className="flex-[1_1_0]" />
              <NoteCard note={teamNotes.studio} tone="bg-lilac" className="flex-[1_1_0]" />
            </div>
            <div className="flex basis-[min(100%,150px)] grow flex-col gap-3">
              <NoteCard note={teamNotes.adaptable} tone="bg-sage" decor="circle" className="flex-[1_1_0]" />
              <PhotoCard member={teamRoles.testing} className="flex-[1_1_0]" />
            </div>
            <div className="flex basis-[min(100%,130px)] grow-[0.8] flex-col gap-3">
              <PhotoCard member={teamRoles.design} className="flex-[0.7_1_0]" />
              <NoteCard
                note={teamNotes.scope}
                tone="bg-peach"
                decor="arcs"
                large
                className="flex-[1.1_1_0]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
