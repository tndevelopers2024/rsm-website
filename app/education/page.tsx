import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LIVE } from "@/lib/launch";
import { ComingSoon } from "@/components/ComingSoon";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Presentation, Check, Wrench, Landmark } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Reveal, RevealMask } from "@/components/Reveal";
import { DuoImage } from "@/components/DuoImage";
import { Orbits } from "@/components/Orbits";

export const metadata: Metadata = pageMeta({ title: "Education & CPD", description: "Building Expertise. Strengthening Clinical Practice. Improving Patient Care. Quarterly CPD since July 2025 and yearly scientific conferences since 2024.", path: "/education" });

const cpdPriorities = [
  "Keeping healthcare professionals informed about developments in rheumatology.",
  "Encouraging discussion of clinical challenges and management approaches.",
  "Promoting evidence-based medical practice.",
  "Creating opportunities for knowledge-sharing among professionals.",
  "Strengthening the capabilities of the wider rheumatology community.",
];

const learning = [
  { i: CalendarDays, t: "Quarterly CPD Activities", d: "Regular professional learning sessions conducted throughout the year.", when: "Quarterly", href: "/contact" },
  { i: Presentation, t: "Annual Scientific Conference", d: "A yearly gathering for clinical updates, expert discussions and scientific exchange.", when: "Yearly", href: "/news" },
  { i: Wrench, t: "PAFLAR 2027 Pre-congress Workshop", d: "Artemis Cascavelle Hospital, Mauritius.", when: "7 May 2027", href: "/paflar-2027/programme" },
  { i: Landmark, t: "PAFLAR 2027 Main Congress", d: "Hilton Mauritius Resort & Spa, Flic-en-Flac.", when: "8–9 May 2027", href: "/paflar-2027/programme" },
];

function EducationPage() {
  return (
    <>
      <PageHero
        eyebrow="Education & CPD"
        title="Building Expertise. Strengthening Clinical Practice. Improving Patient Care."
        lead="Our ambition goes beyond keeping professionals informed. It is to build the specialist expertise and educational foundations needed for better rheumatology care in Mauritius and across Africa."
        image="heroPanel" tone="none" position="object-[center_40%]" crumbs={[{ label: "Education & CPD" }]}
      />

      {/* CPD */}
      <section className="py-24 md:py-32">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2 lg:gap-24">
          <RevealMask className="relative h-[520px] overflow-hidden rounded-[28px]">
            <DuoImage name="microphone" tone="none" sizes="50vw" className="h-full w-full" alt="Speaker at a medical education session" />
          </RevealMask>
          <div>
            <SectionHead eyebrow="Continuing Professional Development" title={<>Learning That Continues <em>Beyond Medical Training.</em></>} />
            <Reveal delay={0.1}><p className="mt-8 text-[1.15rem] text-ink">Since July 2025, RSM has conducted quarterly CPD activities to encourage ongoing medical education and professional learning.</p></Reveal>
            <Reveal delay={0.15}><p className="mt-4 text-muted">These sessions provide opportunities for healthcare professionals to engage with developments in rheumatology, exchange clinical perspectives and strengthen their understanding of emerging medical practices.</p></Reveal>
            <Reveal delay={0.2} className="mt-8">
              <div className="font-cond text-[13px] uppercase tracking-[0.2em] text-teal">Our CPD priorities include</div>
              <ul className="mt-4 space-y-3">
                {cpdPriorities.map((p) => <li key={p} className="flex gap-3 text-[15.5px] text-ink/85"><Check className="mt-1 h-4 w-4 shrink-0 text-teal" />{p}</li>)}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Yearly scientific conferences */}
      <section className="grain relative isolate overflow-hidden bg-navy py-24 text-white md:py-32">
        <Orbits className="absolute -left-60 -top-60 -z-10 w-[800px] opacity-40" />
        <div className="wrap grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
          <div>
            <SectionHead light eyebrow="Yearly Scientific Conferences" title={<>Bringing Scientific Knowledge and <em>Clinical Experience Together.</em></>} />
            <Reveal delay={0.1}><p className="mt-8 text-[1.1rem] text-white/85">Since 2024, RSM has organised yearly scientific conferences that bring together local and international faculty, clinicians and other healthcare professionals.</p></Reveal>
            <Reveal delay={0.15}><p className="mt-4 text-white/70">These gatherings encourage scientific exchange, expert discussions and exposure to emerging developments in the speciality.</p></Reveal>
            <Reveal delay={0.2}><p className="mt-4 text-white/70">They also provide opportunities for professionals to engage with international perspectives and how knowledge can contribute to clinical practice in Mauritius.</p></Reveal>
          </div>
          <RevealMask className="relative h-[460px] overflow-hidden rounded-[28px]">
            <DuoImage name="aflarBallroom" tone="none" sizes="45vw" className="h-full w-full" alt="Delegates at a Society scientific conference" />
          </RevealMask>
        </div>
      </section>

      {/* International learning */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow="International Learning" title={<>Bringing Global Knowledge <em>Closer to Local Practice.</em></>} lead="RSM's educational activities provide opportunities for healthcare professionals to participate in continuing medical education and scientific exchange." />
          <div className="mt-14 overflow-hidden rounded-[24px] ring-1 ring-line">
            {learning.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.06}>
                <Link href={x.href} className="group grid items-center gap-4 border-b border-line bg-white px-7 py-7 transition last:border-0 hover:bg-aqua md:grid-cols-[56px_170px_1fr_auto] md:px-8">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-aqua text-teal transition group-hover:bg-teal group-hover:text-white"><x.i className="h-5 w-5" /></span>
                  <span className="font-cond text-[15px] uppercase tracking-[0.14em] text-teal">{x.when}</span>
                  <span><span className="block font-display text-lg font-semibold text-navy">{x.t}</span><span className="mt-0.5 block text-muted">{x.d}</span></span>
                  <ArrowRight className="hidden h-5 w-5 text-navy transition group-hover:translate-x-1 md:block" />
                </Link>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-6 text-[14.5px] text-muted">Details of forthcoming CPD sessions, educational programmes and approved learning resources will be published as they are confirmed.</Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="grain relative isolate overflow-hidden bg-navy-deep py-24 text-center text-white md:py-28">
        <Orbits className="absolute left-1/2 top-1/2 -z-10 w-[860px] -translate-x-1/2 -translate-y-1/2 opacity-30" />
        <div className="wrap max-w-3xl">
          <Reveal><h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.08]">Better Education Today. <em className="font-serif italic text-sky">Stronger Rheumatology Tomorrow.</em></h2></Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/paflar-2027" className="btn btn-gold">Explore PAFLAR 2027 <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="btn btn-ghost">Contact the Society <ArrowUpRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return LIVE.education ? <EducationPage /> : <ComingSoon title="Education & CPD" />;
}
