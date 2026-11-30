import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Mail, MapPin, GraduationCap, Megaphone, Users, FlaskConical, Info } from "lucide-react";
import { pageMeta } from "@/lib/seo";
import { sponsorship as s } from "@/lib/content";
import { PageHero } from "@/components/PageHero";
import { CongressSubNav } from "@/components/CongressSubNav";
import { SectionHead } from "@/components/SectionHead";
import { Reveal } from "@/components/Reveal";
import { CongressCta } from "@/components/CongressCta";
import { ParticleWaves } from "@/components/Abstracts";

export const metadata: Metadata = pageMeta({
  title: "Sponsorship · PAFLAR 2027",
  description: "Partnering to build a stronger future for rheumatology. Sponsorship and partnership opportunities with the Rheumatology Society, Mauritius and the 7th PAFLAR Congress, 7–9 May 2027.",
  path: "/paflar-2027/sponsorship",
  paflar: true,
});

const mail = `mailto:${s.secretariat}?subject=${encodeURIComponent("Sponsorship enquiry · Rheumatology Society, Mauritius")}`;

const why = [
  { i: GraduationCap, t: "Strengthen Medical Education", d: "Support scientific conferences, CPD activities, workshops and professional learning opportunities that help healthcare professionals stay informed about developments in rheumatology." },
  { i: Megaphone, t: "Improve Public Awareness", d: "Contribute to campaigns that encourage better understanding of rheumatic diseases, their symptoms, diagnosis and impact on everyday life." },
  { i: Users, t: "Build Specialist Capacity", d: "Help create opportunities for knowledge exchange, professional development and collaboration that support the growth of rheumatology expertise in Mauritius and the wider African region." },
  { i: FlaskConical, t: "Encourage Research and Collaboration", d: "Support the development of research networks and scientific initiatives that can contribute to a stronger evidence base for rheumatology care." },
];
const partners = [
  "Pharmaceutical and healthcare organisations.",
  "Medical technology and healthcare service providers.",
  "Hospitals and healthcare institutions.",
  "Universities and academic organisations.",
  "Corporate and institutional partners.",
  "Organisations supporting medical education and public health.",
];

export default function SponsorshipPage() {
  return (
    <>
      <PageHero eyebrow="Sponsorship & Partnerships" title="Partnering to Build a Stronger Future for Rheumatology" lead="The Rheumatology Society, Mauritius welcomes partnerships with organisations that share its commitment to advancing rheumatology education, improving awareness and strengthening access to quality care." image="sponsorStage" tone="none" position="object-[center_40%]" crumbs={[{ label: "PAFLAR 2027", href: "/paflar-2027" }, { label: "Sponsorship" }]}>
        <div className="flex flex-wrap gap-3">
          <a href={mail} className="btn btn-gold"><Mail className="h-4 w-4" /> Enquire About Sponsorship</a>
          <a href="#why" className="btn btn-ghost">Why support RSM <ArrowRight className="h-4 w-4" /></a>
        </div>
      </PageHero>
      <CongressSubNav />

      {/* WHY SUPPORT */}
      <section id="why" className="relative isolate scroll-mt-32 overflow-hidden py-24 md:py-32">
        <ParticleWaves className="inset-x-0 bottom-0 -z-10 h-[220px] w-full" opacity={0.18} rows={8} />
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <SectionHead eyebrow="Why Support RSM?" title={<>A stronger and more <em>connected rheumatology community.</em></>} />
            <Reveal delay={0.1}>
              <p className="text-[1.08rem] leading-relaxed text-muted">Your support can help create opportunities that benefit healthcare professionals and, ultimately, the people living with rheumatic diseases.</p>
              <p className="mt-4 text-[1.08rem] leading-relaxed text-muted">Supporting RSM means contributing to the development of a stronger and more connected rheumatology community.</p>
            </Reveal>
          </div>
          <Reveal className="mt-12"><div className="font-cond text-[13px] uppercase tracking-[0.2em] text-teal">Sponsorship and institutional partnerships can help the Society</div></Reveal>
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            {why.map((w, i) => (
              <Reveal key={w.t} delay={(i % 2) * 0.08} className="group flex gap-6 rounded-[24px] bg-white p-8 ring-1 ring-line transition hover:shadow-[0_30px_60px_-40px_rgba(20,45,70,.45)]">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-aqua text-teal transition group-hover:bg-teal group-hover:text-white"><w.i className="h-6 w-6" /></span>
                <div><h3 className="text-xl font-semibold text-navy">{w.t}</h3><p className="mt-2 text-[15.5px] text-muted">{w.d}</p></div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORTING PAFLAR 2027 */}
      <section className="bg-mist py-24 md:py-32">
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
          <Reveal className="relative order-2 lg:order-1">
            <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]">
              <Image src="/images/aflar2019/a04.jpg" alt="Faculty on stage at the AFLAR 2019 conference in Mauritius" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover object-[center_40%]" />
            </div>
            <div className="absolute -bottom-6 left-6 right-6 flex items-center gap-4 rounded-2xl bg-navy-deep p-5 text-white shadow-[0_30px_60px_-30px_rgba(11,32,52,.7)] sm:left-auto sm:w-[330px]">
              <MapPin className="h-5 w-5 shrink-0 text-gold" />
              <div className="text-[14px] leading-snug"><div className="font-medium">Hilton Mauritius, Flic-en-Flac · 8–9 May</div><div className="text-white/60">Workshop: Artemis Cascavelle Hospital · 7 May</div></div>
            </div>
          </Reveal>
          <div className="order-1 lg:order-2">
            <SectionHead eyebrow="Supporting PAFLAR 2027" title={<>An important opportunity for the <em>African and international rheumatology community.</em></>} />
            <Reveal delay={0.1}><p className="mt-7 text-[1.08rem] text-ink">The 7th PAFLAR Congress, hosted in Mauritius from 7–9 May 2027, is an important opportunity to bring together the African and international rheumatology community.</p></Reveal>
            <Reveal delay={0.15}><p className="mt-4 text-muted">The event will provide a platform for scientific exchange, professional networking and discussion about the future of rheumatology across the continent.</p></Reveal>
            <Reveal delay={0.2}><p className="mt-4 text-muted">RSM welcomes sponsorship and partnership enquiries from organisations interested in supporting the congress and its wider educational and professional objectives.</p></Reveal>
            <Reveal delay={0.25}><Link href="/paflar-2027" className="btn btn-outline mt-8">About PAFLAR 2027 <ArrowRight className="h-4 w-4" /></Link></Reveal>
          </div>
        </div>
      </section>

      {/* OPPORTUNITIES */}
      <section className="relative isolate overflow-hidden bg-navy-deep py-24 text-white md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <div>
            <SectionHead light eyebrow="Opportunities for Partnership" title={<>Open to discussing <em>sponsorship and collaboration.</em></>} lead="RSM is open to discussing sponsorship and collaboration opportunities with:" />
            <Reveal delay={0.15} className="mt-8 flex gap-3 rounded-2xl bg-white/[.06] p-5 text-[14.5px] text-white/75 ring-1 ring-white/12">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-sky" />
              Sponsorship arrangements can be discussed according to the nature of the activity, the objectives of the partnership and applicable professional and ethical requirements.
            </Reveal>
            <Reveal delay={0.2}><a href={mail} className="btn btn-gold mt-8"><Mail className="h-4 w-4" /> Enquire About Sponsorship</a></Reveal>
          </div>
          <div className="grid gap-3 self-start">
            {partners.map((p, i) => (
              <Reveal key={p} delay={i * 0.05} className="flex items-center gap-4 rounded-2xl bg-white/[.06] px-6 py-4 ring-1 ring-white/12">
                <Check className="h-5 w-5 shrink-0 text-teal-bright" />
                <span className="text-[16px]">{p}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACTS */}
      <section className="bg-mist py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-20">
          <div>
            <SectionHead eyebrow="Get in Touch" title={<>Contact us for a <em>custom quote.</em></>} lead="Tell us about your organisation and the kind of support you have in mind, and we will prepare a sponsorship proposal tailored to your objectives." />
            <Reveal delay={0.15} className="mt-9 rounded-[24px] bg-navy-deep p-7 text-white">
              <div className="font-cond text-[12px] uppercase tracking-[0.22em] text-gold">PAFLAR Secretariat</div>
              <a href={mail} className="mt-2 block break-all font-display text-[1.35rem] font-light hover:text-sky">{s.secretariat}</a>
              <a href={mail} className="btn btn-gold mt-6"><Mail className="h-4 w-4" /> Enquire About Sponsorship</a>
            </Reveal>
          </div>
          <div className="grid gap-4 self-start">
            {s.contacts.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.08} className="flex items-center gap-5 rounded-[22px] bg-white p-6 ring-1 ring-line">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-teal to-navy font-display text-lg font-semibold text-white">
                  {c.name.replace(/^Dr\s*(\(Mrs\)\s*)?/, "").split(" ").filter(Boolean).slice(0, 2).map((w) => w[0]).join("")}
                </span>
                <div className="min-w-0">
                  <div className="font-cond text-[12px] uppercase tracking-[0.2em] text-teal">{c.role}</div>
                  <div className="mt-1 text-[17px] font-semibold text-navy">{c.name}</div>
                  <div className="mt-0.5 text-[14px] text-muted">{c.org}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CongressCta />
    </>
  );
}
