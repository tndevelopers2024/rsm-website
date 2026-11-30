import type { Metadata } from "next";
import Image from "next/image";
import { pageMeta } from "@/lib/seo";
import { LIVE } from "@/lib/launch";
import { ComingSoon } from "@/components/ComingSoon";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Building2, Check, GraduationCap, HeartHandshake, Landmark, Quote } from "lucide-react";
import { initiatives, journeyLong } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Reveal, RevealMask } from "@/components/Reveal";
import { DuoImage } from "@/components/DuoImage";
import { Pending } from "@/components/Pending";
import { Orbits } from "@/components/Orbits";
import { CircleText } from "@/components/CircleText";

export const metadata: Metadata = pageMeta({ title: "About the Society", description: "Established in 2015, the Rheumatology Society, Mauritius advances rheumatology in Mauritius and across Africa through education, equitable patient care and international collaboration.", path: "/about" });

const commitments = [
  { i: GraduationCap, t: "Advancing Medical Excellence", d: "Strengthening specialist expertise through scientific conferences, continuing professional development, research and international knowledge exchange." },
  { i: HeartHandshake, t: "Making Care More Accessible", d: "Advocating for equitable access to diagnosis and treatment, irrespective of whether patients seek care through public or private healthcare services." },
  { i: Landmark, t: "Building Sustainable Healthcare Systems", d: "Supporting long-term patient follow-up, affordable treatment pathways, specialist capacity building and stronger institutional collaboration." },
];
const missionPoints = [
  "Strengthening the knowledge and clinical capabilities of healthcare professionals.",
  "Promoting equitable access to rheumatology treatments across public and private healthcare.",
  "Supporting affordable, sustainable treatment and continuity of patient care.",
  "Building specialist capacity and opportunities for professional development.",
];

function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About the Society"
        title="Shaping the Future of Rheumatology, in Mauritius and Beyond."
        lead="Established in 2015, the Rheumatology Society, Mauritius (RSM) has grown from a professional medical society into an active contributor to the advancement of rheumatology in Mauritius and across Africa."
        image="heroTeam" tone="none"
        crumbs={[{ label: "About" }]}
      />

      {/* Intro + purpose */}
      <section className="py-20 md:py-28">
        <div className="wrap grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-20">
          <Reveal><p className="text-[1.2rem] leading-relaxed text-ink md:text-[1.3rem]">From bringing African rheumatology communities together at the landmark 2019 AFLAR Congress to working towards a common paediatric rheumatology curriculum in 2027, RSM continues to champion better medical education, equitable patient care and stronger international collaboration.</p></Reveal>
          <Reveal delay={0.1} className="relative overflow-hidden rounded-[28px] bg-navy p-10 text-white md:p-12">
            <Quote className="absolute right-8 top-8 h-14 w-14 text-white/10" />
            <div className="font-cond text-[13px] uppercase tracking-[0.22em] text-gold">Our purpose</div>
            <p className="mt-4 font-display text-[clamp(1.3rem,2.2vw,1.75rem)] font-light leading-[1.45]">Our purpose is simple: to ensure that progress in rheumatology reaches beyond medical institutions and conferences to make a meaningful difference in patients&apos; lives.</p>
          </Reveal>
        </div>
      </section>

      {/* Who we are */}
      <section className="bg-mist py-24 md:py-32">
        <div className="wrap grid gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-24">
          <div>
            <SectionHead eyebrow="Who We Are" title={<>Bringing Expertise Together. <em>Making Better Care Possible.</em></>} />
            {[
              "Rheumatic diseases affect people across all stages of life, from childhood to adulthood. Yet access to timely diagnosis, specialist expertise and appropriate treatment remains a challenge for many patients.",
              "The Rheumatology Society, Mauritius was established in July 2015 to strengthen the practice of rheumatology and bring together the healthcare professionals, institutions and partners needed to address these challenges.",
              "Over the years, RSM has expanded its contribution beyond professional development. Its work has helped strengthen regional collaboration, promote awareness of rheumatic diseases and encourage a more connected approach to specialist healthcare.",
            ].map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.06}>
                <p className={i === 0 ? "mt-8 text-[1.2rem] leading-relaxed text-ink" : "mt-5 text-[1.05rem] text-muted"}>{p}</p>
              </Reveal>
            ))}
          </div>
          <div className="relative min-h-[520px]">
            <RevealMask className="absolute inset-0 bottom-[22%] overflow-hidden rounded-[28px]">
              <DuoImage name="aflarBallroom" tone="none" sizes="45vw" className="h-full w-full" alt="Scientific session at a Society congress" />
            </RevealMask>
            <RevealMask delay={0.15} className="absolute bottom-0 left-[12%] h-[38%] w-[56%] overflow-hidden rounded-[28px] border-[10px] border-mist">
              <DuoImage name="aflarTalk" tone="none" sizes="30vw" className="h-full w-full" alt="Speaker at a scientific conference" />
            </RevealMask>
            <CircleText text="ESTABLISHED JULY 2015 · MAURITIUS · " color="#087f83" size={160} className="absolute -right-4 bottom-10 hidden md:block" />
          </div>
        </div>
        <div className="wrap mt-16">
          <Reveal><div className="font-cond text-[13px] uppercase tracking-[0.2em] text-teal">The Society&apos;s priorities are built around three interconnected commitments</div></Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {commitments.map((c, i) => (
              <Reveal key={c.t} delay={i * 0.08} className="rounded-[24px] bg-white p-8 ring-1 ring-line">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-aqua text-teal"><c.i className="h-6 w-6" /></span>
                <h3 className="mt-6 text-xl font-semibold text-navy">{c.t}</h3>
                <p className="mt-2 text-[15.5px] text-muted">{c.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="grain relative isolate overflow-hidden bg-navy py-24 text-white md:py-32">
        <Orbits className="absolute -right-60 -top-60 -z-10 w-[860px] opacity-50" />
        <div className="wrap grid gap-6 lg:grid-cols-2">
          <Reveal className="rounded-[28px] bg-white/[.05] p-10 ring-1 ring-white/10 md:p-14">
            <span className="font-cond text-[14px] uppercase tracking-[0.25em] text-gold">Our Vision</span>
            <h2 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.2]">A Future Where Quality Rheumatology Care Is <em className="font-serif italic text-sky">Within Everyone&apos;s Reach.</em></h2>
            <p className="mt-6 border-t border-white/10 pt-6 text-[1.1rem] leading-relaxed text-white/80">To establish Mauritius as a centre of excellence in rheumatology, recognised for clinical expertise, equitable access to treatment, research, innovation and sustainable patient care.</p>
          </Reveal>
          <Reveal delay={0.12} className="rounded-[28px] bg-white/[.05] p-10 ring-1 ring-white/10 md:p-14">
            <span className="font-cond text-[14px] uppercase tracking-[0.25em] text-gold">Our Mission</span>
            <h2 className="mt-5 font-display text-[clamp(1.6rem,2.6vw,2.2rem)] font-light leading-[1.2]">Turning Medical Progress into <em className="font-serif italic text-sky">Meaningful Patient Impact.</em></h2>
            <p className="mt-6 border-t border-white/10 pt-6 text-[1.1rem] leading-relaxed text-white/80">To advance rheumatology through professional education, scientific research, public awareness, patient advocacy and international collaboration.</p>
            <div className="mt-6 font-cond text-[12.5px] uppercase tracking-[0.2em] text-white/55">We are committed to</div>
            <ul className="mt-3 space-y-2.5">
              {missionPoints.map((m) => <li key={m} className="flex gap-3 text-[15px] text-white/80"><Check className="mt-1 h-4 w-4 shrink-0 text-sky" />{m}</li>)}
            </ul>
          </Reveal>
          <Reveal className="rounded-[28px] bg-gold/10 p-10 ring-1 ring-gold/30 md:p-12 lg:col-span-2">
            <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
              <div>
                <span className="font-cond text-[14px] uppercase tracking-[0.25em] text-gold">Aims and Objectives</span>
                <h3 className="mt-3 font-display text-[clamp(1.4rem,2.2vw,1.8rem)] font-light">A Clear Direction for Advancing Rheumatology.</h3>
                <p className="mt-3 max-w-3xl text-white/80">RSM&apos;s work is guided by its commitment to strengthen specialist practice, improve patient access and support the development of rheumatology services in Mauritius.</p>
                <p className="mt-3 max-w-3xl text-white/60">The Society&apos;s formal aims and objectives will be published here in accordance with its approved constitution.</p>
              </div>
              <Pending>Awaiting approved constitution</Pending>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Journey */}
      <section id="journey" className="scroll-mt-24 py-24 md:py-32">
        <div className="wrap">
          <SectionHead
            eyebrow="Our Journey"
            title={<>When medical communities work together, <em>progress becomes possible.</em></>}
            lead="Today, RSM is looking towards another important milestone: the 7th PAFLAR Congress in 2027, with an ambition to advance paediatric rheumatology education through a common curriculum for future specialists."
          />
          <Reveal delay={0.1}><p className="mt-5 max-w-3xl text-muted">Our journey reflects a consistent belief: when medical communities work together, progress becomes possible on a much larger scale.</p></Reveal>

          <ol className="relative mt-16 space-y-6 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-px before:bg-line md:before:left-[39px]">
            {journeyLong.map((m, i) => (
              <Reveal key={m.year} delay={0.04 * i}>
                <li className="relative grid gap-5 pl-16 md:grid-cols-[200px_1fr] md:gap-10 md:pl-24">
                  <span className={
                    "absolute left-[15px] top-8 grid place-items-center rounded-full ring-8 ring-white md:left-[27px] " +
                    ("highlight" in m && m.highlight ? "h-7 w-7 -translate-x-[1px] bg-crimson" : "future" in m && m.future ? "h-6 w-6 bg-gold" : "h-6 w-6 bg-teal")
                  } />
                  <div className="pt-5">
                    <div className={"font-serif text-[clamp(2.4rem,4vw,3.4rem)] font-light leading-none " + ("highlight" in m && m.highlight ? "text-crimson" : "future" in m && m.future ? "text-[#a8862f]" : "text-teal")}>{m.year}</div>
                    {"highlight" in m && m.highlight && <div className="mt-2 font-cond text-[12px] uppercase tracking-[0.2em] text-crimson">Defining moment</div>}
                    {"future" in m && m.future && <div className="mt-2 font-cond text-[12px] uppercase tracking-[0.2em] text-[#a8862f]">Upcoming</div>}
                  </div>
                  <div className={"rounded-[24px] p-7 md:p-9 " + ("highlight" in m && m.highlight ? "bg-white shadow-[0_30px_70px_-45px_rgba(20,45,70,.55)] ring-2 ring-crimson/20" : "future" in m && m.future ? "bg-navy-deep text-white" : "bg-mist")}>
                    <h3 className={"text-[1.35rem] font-semibold leading-snug " + ("future" in m && m.future ? "text-white" : "text-navy")}>{m.title}</h3>
                    {m.text.map((t, j) => <p key={j} className={"mt-3 text-[15.5px] leading-relaxed " + ("future" in m && m.future ? "text-white/75" : "text-muted")}>{t}</p>)}
                    {"highlight" in m && m.highlight && (
                      <div className="mt-6 grid grid-cols-3 gap-3">
                        {["/images/aflar2019/a03.jpg", "/images/aflar2019/a01.jpg", "/images/aflar2019/a26.jpg"].map((src) => (
                          <div key={src} className="relative aspect-[4/3] overflow-hidden rounded-xl"><Image src={src} alt="9th AFLAR Conference, Mauritius 2019" fill sizes="(min-width:768px) 220px, 30vw" className="object-cover" /></div>
                        ))}
                      </div>
                    )}
                    {"future" in m && m.future && (
                      <div className="mt-7 flex flex-wrap items-center gap-4">
                        <span className="rounded-full bg-white/10 px-4 py-2 text-[14px] ring-1 ring-white/20">Congress dates: 7–9 May 2027</span>
                        <Link href="/paflar-2027" className="btn btn-gold">Discover PAFLAR 2027 <ArrowRight className="h-4 w-4" /></Link>
                      </div>
                    )}
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Future initiatives */}
      <section id="initiatives" className="scroll-mt-24 bg-mist py-24 md:py-32">
        <div className="wrap">
          <SectionHead
            eyebrow="Future Initiatives"
            title={<>Building on Our Achievements. <em>Preparing for Tomorrow.</em></>}
            lead="RSM's future direction is guided by the understanding that stronger rheumatology services require sustained effort, institutional commitment and forward planning."
          />
          <Reveal delay={0.1}><p className="mt-5 text-muted">The Society is exploring several initiatives that could support the next phase of development:</p></Reveal>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {initiatives.map((x, i) => (
              <Reveal key={x.key} delay={(i % 3) * 0.08} className={x.key === "coe" ? "group relative overflow-hidden rounded-[28px] bg-navy text-white" : "group overflow-hidden rounded-[28px] bg-white ring-1 ring-line"}>
                <div className="relative h-52 overflow-hidden">
                  <DuoImage name={x.image} tone={x.key === "coe" ? "gold" : "navy"} sizes="33vw" className="!absolute inset-0 transition duration-[1400ms] group-hover:scale-105" />
                  <span className="absolute left-6 top-6 font-cond text-[13px] uppercase tracking-[0.2em] text-white">0{i + 1}</span>
                </div>
                <div className="p-8">
                  <h3 className={x.key === "coe" ? "flex items-center gap-3 text-[1.35rem] font-medium" : "text-[1.35rem] font-medium text-navy"}>{x.key === "coe" && <Building2 className="h-6 w-6 shrink-0 text-gold" />}{x.title}</h3>
                  <p className={x.key === "coe" ? "mt-3 text-white/75" : "mt-3 text-muted"}>{x.text}</p>
                  <div className={x.key === "coe" ? "mt-6 font-cond text-[12px] uppercase tracking-[0.2em] text-gold" : "mt-6 font-cond text-[12px] uppercase tracking-[0.2em] text-teal"}>{x.key === "coe" ? "Long-term vision" : "Future initiative"}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-8 max-w-3xl text-[14.5px] text-muted">These are future-facing initiatives. Their implementation will depend on the Society&apos;s governance processes, available resources and relevant approvals.</Reveal>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="grain relative isolate overflow-hidden bg-navy-deep py-24 text-center text-white md:py-28">
        <Orbits className="absolute left-1/2 top-1/2 -z-10 w-[860px] -translate-x-1/2 -translate-y-1/2 opacity-30" />
        <div className="wrap max-w-3xl">
          <Reveal><h2 className="font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-light leading-[1.08]">The Future Is a <em className="font-serif italic text-sky">Shared Responsibility.</em></h2></Reveal>
          <Reveal delay={0.15} className="mt-10 flex flex-wrap justify-center gap-4">
            <Link href="/research" className="btn btn-gold">Explore Our Initiatives <ArrowRight className="h-4 w-4" /></Link>
            <Link href="/committee" className="btn btn-ghost">Meet the Team <ArrowUpRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return LIVE.about ? <AboutPage /> : <ComingSoon title="About the Society" />;
}
