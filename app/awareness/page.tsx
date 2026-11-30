import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LIVE } from "@/lib/launch";
import { ComingSoon } from "@/components/ComingSoon";
import Link from "next/link";
import { ArrowRight, Megaphone, Baby, HandHeart, FileHeart } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { SectionHead } from "@/components/SectionHead";
import { Reveal, RevealMask } from "@/components/Reveal";
import { DuoImage } from "@/components/DuoImage";

export const metadata: Metadata = pageMeta({ title: "Patient Awareness & Advocacy", description: "Ensuring That Progress Reaches Patients: public awareness, World Arthritis Day and the Juvenile Idiopathic Arthritis campaign, for earlier recognition and equitable care.", path: "/awareness" });

const areas = [
  { i: Megaphone, t: "Public awareness campaigns", d: "Community events and media awareness that help recognise rheumatic diseases earlier." },
  { i: Baby, t: "Paediatric rheumatology", d: "Raising awareness that rheumatic diseases also affect children, including the 2023 Juvenile Idiopathic Arthritis campaign." },
  { i: HandHeart, t: "Patient advocacy", d: "Supporting patient advocacy groups and initiatives for people living with rheumatic conditions." },
  { i: FileHeart, t: "Approved public resources", d: "Patient information and public resources, published once approved by the Society." },
];

function AwarenessPage() {
  return (
    <>
      <PageHero eyebrow="Patient Awareness & Advocacy" title="Ensuring That Progress Reaches Patients." lead="Medical advancement has limited value if patients cannot access the care it makes possible. RSM remains committed to improving public understanding of rheumatic diseases and supporting patient advocacy initiatives." image="doctorCare" tone="teal" crumbs={[{ label: "Patient Awareness" }]} />

      <section className="py-28 md:py-36">
        <div className="wrap">
          <Reveal><p className="mb-14 max-w-3xl text-[1.15rem] leading-relaxed text-ink">Future efforts will continue to focus on the importance of early recognition, appropriate treatment, equitable access and long-term patient support.</p></Reveal>
          <SectionHead eyebrow="Awareness Is the Key" title={<>Awareness in Time Ensures <em>Early Intervention.</em></>} lead="Children living with rheumatic diseases need timely diagnosis, appropriate treatment and access to professionals with the necessary specialist expertise." />
          <div className="mt-16 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {areas.map((a, i) => (
              <Reveal key={a.t} delay={i * 0.08} className="rounded-[24px] bg-mist p-8">
                <a.i className="h-9 w-9 text-teal" strokeWidth={1.4} />
                <h3 className="mt-6 text-xl font-semibold text-navy">{a.t}</h3>
                <p className="mt-3 text-[15.5px] text-muted">{a.d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <RevealMask className="relative min-h-[480px]">
          <DuoImage name="doctorElderly" tone="none" sizes="50vw" className="!absolute inset-0" alt="Clinician with an older patient" />
        </RevealMask>
        <div className="flex flex-col justify-center bg-navy px-6 py-24 text-white md:px-20">
          <span className="eyebrow !text-gold">World Arthritis Day at Quatre Bornes · 12 October 2017</span>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.1]">Taking Rheumatology Awareness <em className="font-serif italic text-sky">Beyond the Clinic.</em></h2>
          <p className="mt-6 max-w-lg text-white/80">RSM joined hands with the Association of Rheumatology Concern (ARC) and the Chinese Universities Graduate Union to organise a World Arthritis Day awareness campaign at the Municipality of Quatre Bornes.</p>
          <p className="mt-4 max-w-lg text-white/65">The initiative brought rheumatic diseases into the public conversation, highlighting the importance of awareness, early recognition and better understanding of conditions that affect people across all stages of life.</p>
        </div>
      </section>

      <section className="grid lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center bg-teal px-6 py-24 text-white md:px-20 lg:order-1">
          <span className="eyebrow !text-sky">Paediatric Rheumatology Awareness Campaign · 20 May 2023</span>
          <h2 className="mt-5 font-display text-[clamp(2rem,3.6vw,3.2rem)] font-light leading-[1.1]">Bringing Childhood Rheumatic Diseases <em className="font-serif italic">into Focus.</em></h2>
          <p className="mt-6 max-w-lg text-white/90">On 20 May 2023, RSM organised an awareness campaign on Juvenile Idiopathic Arthritis (JIA) at the Hennessy Park Hotel. The initiative highlighted the importance of recognising rheumatic diseases in children and improving awareness of their diagnosis, treatment and long-term care needs.</p>
          <p className="mt-4 max-w-lg text-white/75">This commitment to paediatric rheumatology continues with the 7th PAFLAR Congress in 2027, where RSM aims to contribute to a common curriculum for training the next generation of paediatric rheumatologists across Africa.</p>
          <Link href="/paflar-2027" className="btn btn-white mt-10 self-start">Discover PAFLAR 2027 <ArrowRight className="h-4 w-4" /></Link>
        </div>
        <RevealMask className="relative order-1 min-h-[480px] lg:order-2">
          <DuoImage name="childPlay" tone="none" sizes="50vw" className="!absolute inset-0" alt="Child at play" />
        </RevealMask>
      </section>
    </>
  );
}

export default function Page() {
  return LIVE.awareness ? <AwarenessPage /> : <ComingSoon title="Patient Awareness & Advocacy" />;
}
