import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LIVE } from "@/lib/launch";
import { ComingSoon } from "@/components/ComingSoon";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Database, FlaskConical, ClipboardList, FileText, Building2, MapPinned, Stethoscope, HeartPulse, Handshake } from "lucide-react";
import { initiatives } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { DuoImage } from "@/components/DuoImage";
import { Pending } from "@/components/Pending";
import { Orbits } from "@/components/Orbits";

export const metadata: Metadata = pageMeta({ title: "Research & Publications", description: "Building the Evidence for Better Rheumatology Care: disease registries, scientific research and locally relevant clinical guidelines in Mauritius.", path: "/research" });

const priorities = [
  { n: "01", i: Database, image: "dna" as const, t: "Disease Registries", d: ["Disease registries can provide valuable information about the prevalence, characteristics and patterns of rheumatic diseases within a population. Such initiatives could support a better understanding of local disease patterns, treatment experiences and patient outcomes while creating opportunities for future research.", "Any registry development will require appropriate clinical governance, patient consent where applicable, data protection and institutional approvals."] },
  { n: "02", i: FlaskConical, image: "microscope" as const, t: "Scientific Research", d: ["Research helps translate medical questions into evidence that can inform diagnosis, treatment and patient management. By supporting research engagement and knowledge sharing, the Society aims to contribute to a stronger scientific culture within the local rheumatology community."] },
  { n: "03", i: ClipboardList, image: "doctorReading" as const, t: "Locally Relevant Clinical Guidelines", d: ["RSM aims to support the development and publication of locally relevant rheumatology guidelines. These connect international scientific evidence with local healthcare needs, clinical resources and patient circumstances."] },
];

const importance = [
  { i: MapPinned, t: "Understanding Local Disease Patterns", d: "Information about the rheumatic conditions affecting patients in Mauritius can help identify areas requiring greater clinical attention and research." },
  { i: Stethoscope, t: "Strengthening Clinical Decisions", d: "Scientific evidence and locally relevant guidelines can support more informed and consistent clinical practice." },
  { i: HeartPulse, t: "Supporting Long-term Patient Care", d: "Research into disease progression, treatment experiences and patient outcomes can contribute to a better understanding of long-term care requirements." },
  { i: Handshake, t: "Encouraging Scientific Collaboration", d: "Working with regional and international research communities can create opportunities to share expertise, develop research interests and strengthen scientific contributions from Mauritius." },
];

function ResearchPage() {
  const coe = initiatives.find((x) => x.key === "coe")!;
  return (
    <>
      <PageHero
        eyebrow="Research & Publications"
        title="Building the Evidence for Better Rheumatology Care."
        lead="Every improvement in medical practice begins with a better understanding of disease, treatment and patient outcomes."
        image="researchTalk" tone="none" position="object-[center_22%]" crumbs={[{ label: "Research" }]}
      />

      <section className="py-20 md:py-24">
        <div className="wrap grid gap-8 lg:grid-cols-2 lg:gap-16">
          <Reveal><p className="text-[1.2rem] leading-relaxed text-ink">The Rheumatology Society, Mauritius (RSM) recognises the importance of developing a stronger research environment that reflects the needs and realities of patients in Mauritius.</p></Reveal>
          <Reveal delay={0.1}><p className="text-[1.05rem] leading-relaxed text-muted">Its long-term research priorities include encouraging scientific collaboration, exploring disease registries and supporting the development of locally relevant clinical guidelines.</p></Reveal>
        </div>
      </section>

      {/* Priorities */}
      <section className="bg-mist py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow="Our Research Priorities" title={<>Research That Responds to <em>Local Healthcare Needs.</em></>} />
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {priorities.map((x, i) => (
              <Reveal key={x.t} delay={i * 0.1} className="group overflow-hidden rounded-[28px] bg-white ring-1 ring-line">
                <div className="relative h-56 overflow-hidden">
                  <DuoImage name={x.image} tone="navy" sizes="33vw" className="!absolute inset-0 transition duration-[1400ms] group-hover:scale-105" />
                  <span className="absolute left-6 top-6 font-serif text-4xl font-light text-white">{x.n}</span>
                  <span className="absolute bottom-6 left-6 grid h-14 w-14 place-items-center rounded-2xl bg-white text-teal"><x.i className="h-6 w-6" /></span>
                </div>
                <div className="p-8">
                  <h3 className="text-2xl font-medium text-navy">{x.t}</h3>
                  {x.d.map((p, j) => <p key={j} className={j ? "mt-3 rounded-xl bg-mist p-3 text-[14px] text-ink/75" : "mt-3 text-muted"}>{p}</p>)}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Why research matters */}
      <section className="py-24 md:py-32">
        <div className="wrap">
          <SectionHead eyebrow="The Importance of Research in Mauritius" title={<>Moving Towards More Informed and <em>Sustainable Care.</em></>} lead="Research can contribute to better healthcare in several important ways." />
          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line md:grid-cols-2">
            {importance.map((x, i) => (
              <Reveal key={x.t} delay={(i % 2) * 0.08} className="flex gap-6 bg-white p-9">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-aqua text-teal"><x.i className="h-6 w-6" /></span>
                <div><h3 className="text-xl font-semibold text-navy">{x.t}</h3><p className="mt-2 text-[15.5px] text-muted">{x.d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Long-term vision (retained) */}
      <section className="grain relative isolate overflow-hidden bg-navy-deep py-28 text-white md:py-36">
        <DuoImage name="hospital" tone="gold" className="!absolute inset-0 -z-20 opacity-50" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/40" />
        <Orbits className="absolute -right-40 top-1/2 -z-10 w-[760px] -translate-y-1/2 opacity-60" />
        <div className="wrap max-w-3xl">
          <Reveal><Building2 className="h-12 w-12 text-gold" strokeWidth={1.2} /></Reveal>
          <Reveal delay={0.1}><span className="eyebrow-plain mt-8 block text-gold">Long-term Vision</span></Reveal>
          <Reveal delay={0.15}><h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.2rem)] font-light leading-[1.05]">A Centre of Excellence in <em className="font-serif italic text-sky">Rheumatology.</em></h2></Reveal>
          <Reveal delay={0.25}><p className="mt-7 text-[1.15rem] text-white/75">{coe.text}</p></Reveal>
          <Reveal delay={0.35}><Link href="/partnerships" className="btn btn-gold mt-10">Partner with us <ArrowRight className="h-4 w-4" /></Link></Reveal>
        </div>
      </section>

      {/* Publications (retained) */}
      <section className="py-28 md:py-36">
        <div className="wrap">
          <SectionHead eyebrow="Publications & Guidelines" title={<>Resources <em>for clinicians.</em></>} lead="Local guidelines, publication links and research outputs will be listed here as they become available." />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {["Local clinical guidelines", "Member publications", "Registry reports"].map((t, i) => (
              <Reveal key={t} delay={i * 0.08} className="flex items-center justify-between gap-4 rounded-2xl border border-dashed border-line p-7">
                <div className="flex items-center gap-4"><FileText className="h-6 w-6 text-teal" /><span className="font-display font-semibold text-navy">{t}</span></div>
                <Pending>Soon</Pending>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="grain relative isolate overflow-hidden bg-teal py-24 text-center text-white md:py-28">
        <Orbits className="absolute left-1/2 top-1/2 -z-10 w-[860px] -translate-x-1/2 -translate-y-1/2 opacity-30" />
        <div className="wrap max-w-3xl">
          <Reveal><h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.08]">Better Evidence. Better Understanding. <em className="font-serif italic">Better Care.</em></h2></Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/partnerships" className="btn btn-white">Explore Partnership Opportunities <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/contact" className="btn btn-ghost">Contact the Society <ArrowUpRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return LIVE.research ? <ResearchPage /> : <ComingSoon title="Research & Publications" />;
}
