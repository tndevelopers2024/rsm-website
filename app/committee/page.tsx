import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LIVE } from "@/lib/launch";
import { ComingSoon } from "@/components/ComingSoon";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { committee } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { MemberCard } from "@/components/MemberCard";

export const metadata: Metadata = pageMeta({ title: "The Team", description: "The People Behind the Progress: the office bearers and members of the Rheumatology Society, Mauritius, consultant rheumatologists and physicians across public and private healthcare.", path: "/committee" });

function CommitteePage() {
  const officers = committee.filter((m) => m.officer);
  const members = committee.filter((m) => !m.officer);
  return (
    <>
      <PageHero eyebrow="The Team" title="The People Behind the Progress." lead="The Rheumatology Society, Mauritius is led by a community of consultant rheumatologists and physicians whose collective experience spans public and private healthcare. Together, they contribute to the Society's work in professional education, scientific development, patient awareness and institutional collaboration." image="audience3" crumbs={[{ label: "About", href: "/about" }, { label: "The Team" }]} />
      <section className="py-28 md:py-36">
        <div className="wrap">
          <SectionHead eyebrow="Leadership" title={<>Guiding the Society&apos;s <em>Mission.</em></>} lead="RSM's office bearers provide leadership and direction for the Society's activities, helping guide its professional programmes, institutional priorities and future initiatives." />
          <div className="mt-12 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-5 lg:grid-cols-4">
            {officers.map((m, i) => (
              <Reveal key={m.name} delay={(i % 4) * 0.07}><MemberCard m={m} i={i} /></Reveal>
            ))}
          </div>

          <div className="mt-28">
            <SectionHead eyebrow="Our Members" title={<>A Wider Community of <em>Medical Expertise.</em></>} lead="RSM brings together specialists working in different healthcare settings, creating opportunities for professional exchange, collaboration and a more connected approach to rheumatology practice." />
            <Reveal delay={0.1}><p className="mt-4 max-w-3xl text-muted">Our members contribute to the advancement of the speciality through their clinical expertise and engagement with the Society&apos;s educational and scientific activities.</p></Reveal>
            <div className="mt-10 grid grid-cols-2 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-5">
              {members.map((m, i) => (
                <Reveal key={m.name} delay={i * 0.06}><MemberCard m={m} i={i + 1} compact /></Reveal>
              ))}
            </div>
          </div>

          <Reveal className="mt-20 rounded-[28px] bg-mist p-10 md:p-12">
            <div className="font-cond text-[13px] uppercase tracking-[0.2em] text-teal">Get in touch with the Society</div>
            <h3 className="mt-3 text-2xl font-medium text-navy">Have a Question or Wish to Collaborate?</h3>
            <p className="mt-3 max-w-2xl text-muted">For enquiries to individual office bearers, please use the Society&apos;s official contact channel so that your message can be directed appropriately.</p>
            <Link href="/contact" className="btn btn-teal mt-8">Contact the Society <ArrowRight className="h-4 w-4" /></Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default function Page() {
  return LIVE.committee ? <CommitteePage /> : <ComingSoon title="The Team" />;
}
