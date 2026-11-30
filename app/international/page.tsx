import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LIVE } from "@/lib/launch";
import { ComingSoon } from "@/components/ComingSoon";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Info } from "lucide-react";
import { conferences, congress, paflarThemes } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { Globe } from "@/components/Globe";
import { CircleText } from "@/components/CircleText";
import { Marquee } from "@/components/Marquee";
import { DuoImage } from "@/components/DuoImage";

export const metadata: Metadata = pageMeta({ title: "International Collaboration", description: "Connecting Mauritius with the global rheumatology community, from AFLAR 2019 in Mauritius to the 7th PAFLAR Congress in 2027.", path: "/international" });

function InternationalPage() {
  return (
    <>
      <PageHero eyebrow="International Collaboration" title="Connecting Mauritius with the Global Rheumatology Community." lead="Through regional and international engagement, RSM works to connect Mauritian healthcare professionals with the wider rheumatology community, while contributing to the development of the specialty across Africa." image="intlFaculty" tone="none" position="object-[center_8%]" crumbs={[{ label: "International" }]} />

      <section className="relative overflow-hidden bg-ink py-28 text-white md:py-36">
        <div className="wrap grid items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHead light eyebrow="International Engagement" title={<>From Regional Connections to <em>Continental Collaboration.</em></>} />
            <div className="mt-12 grid gap-4 sm:grid-cols-2">
              {conferences.map((c, i) => (
                <Reveal key={c.code} delay={i * 0.08} className="rounded-2xl bg-white/[.05] p-7 ring-1 ring-white/10">
                  <div className="font-cond text-[12px] uppercase tracking-[0.2em] text-gold">{c.region}</div>
                  <div className="mt-2 font-display text-3xl font-bold">{c.code}</div>
                  {c.name !== c.code && <p className="mt-1 text-[14.5px] text-white/60">{c.name}</p>}
                </Reveal>
              ))}
            </div>
            <p className="mt-8 flex gap-3 text-[14px] text-white/50"><Info className="mt-0.5 h-4 w-4 shrink-0" />Participation in international conferences is listed separately from formal institutional partnerships or affiliations.</p>
          </div>
          <Reveal className="relative mx-auto w-full max-w-[560px]">
            <Globe />
            <CircleText text="INTERNATIONAL · COLLABORATION · EXCHANGE · " className="absolute -left-6 -top-6" size={200} />
          </Reveal>
        </div>
        <Marquee items={["AFLAR", "PAFLAR", "IRACON", "EULAR", "ACR", "SFR", "SOFREMIP", "JIR", "Global Task Force"]} className="mt-24 border-y border-white/10 py-7 text-white/80" />
      </section>

      <section className="py-28 md:py-36">
        <div className="wrap">
          <SectionHead
            eyebrow="PAFLAR"
            title={<>The Paediatric Society of the <em>African League Against Rheumatism.</em></>}
            lead="PAFLAR is focused on advancing paediatric rheumatology in Africa. The Rheumatology Society, Mauritius is collaborating with PAFLAR, as an independent Mauritian professional society, to host the 7th PAFLAR Congress."
            aside={<a href={congress.links.paflar} target="_blank" rel="noopener noreferrer" className="btn btn-outline">Visit PAFLAR <ArrowUpRight className="h-4 w-4" /></a>}
          />
          <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] bg-line ring-1 ring-line md:grid-cols-2 lg:grid-cols-3">
            {paflarThemes.map((t, i) => (
              <Reveal key={t.title} delay={(i % 3) * 0.08} className="bg-white p-9">
                <div className="font-serif text-4xl font-light text-teal">0{i + 1}</div>
                <h3 className="mt-5 text-xl font-semibold text-navy">{t.title}</h3>
                <p className="mt-2 text-[15.5px] text-muted">{t.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Looking ahead: PAFLAR 2027 */}
      <section className="grain relative isolate overflow-hidden bg-navy-deep py-24 text-white md:py-32">
        <DuoImage name="heroSea" tone="none" className="!absolute inset-0 -z-20 opacity-35" imgClassName="object-[center_40%]" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy-deep via-navy-deep/90 to-navy-deep/50" />
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Reveal><span className="eyebrow !text-gold">Looking Ahead</span></Reveal>
            <Reveal delay={0.1}><h2 className="mt-5 font-display text-[clamp(2.2rem,4.4vw,3.8rem)] font-light leading-[1.06]">Looking Ahead: <em className="font-serif italic text-sky">PAFLAR 2027.</em></h2></Reveal>
            <Reveal delay={0.15}><p className="mt-7 max-w-xl text-[1.1rem] text-white/85">Mauritius will host the 7th Pan African League of Associations for Rheumatology (PAFLAR) Congress from 7–9 May 2027.</p></Reveal>
            <Reveal delay={0.2}><p className="mt-4 max-w-xl text-white/70">For RSM, the congress represents an opportunity to build on the regional connections established in 2019 and contribute to the next stage of African rheumatology development.</p></Reveal>
            <Reveal delay={0.25}><p className="mt-4 max-w-xl text-white/70">The wider objective is to help strengthen specialist capacity and improve the future of paediatric rheumatology across the continent.</p></Reveal>
            <Reveal delay={0.3} className="mt-10 flex flex-wrap gap-4">
              <Link href="/paflar-2027" className="btn btn-gold">Discover PAFLAR 2027 <ArrowRight className="h-4 w-4" /></Link>
              <Link href="/partnerships" className="btn btn-ghost">Explore Collaboration Opportunities <ArrowUpRight className="h-4 w-4" /></Link>
            </Reveal>
          </div>
          <Reveal delay={0.2} className="grid gap-3">
            {[["2019", "9th AFLAR Conference hosted in Mauritius", "Regional connections established"], ["2027", "7th PAFLAR Congress · 7–9 May", "Paediatric rheumatology across the continent"]].map(([y, t, d], i) => (
              <div key={y} className={"rounded-2xl p-6 ring-1 " + (i ? "bg-gold/15 ring-gold/40" : "bg-white/[.06] ring-white/12")}>
                <div className={"font-serif text-4xl font-light " + (i ? "text-gold" : "text-sky")}>{y}</div>
                <div className="mt-2 font-semibold">{t}</div>
                <div className="text-[14px] text-white/60">{d}</div>
              </div>
            ))}
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return LIVE.international ? <InternationalPage /> : <ComingSoon title="International Collaboration" />;
}
