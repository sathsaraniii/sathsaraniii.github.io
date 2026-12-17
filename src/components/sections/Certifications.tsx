import CertificationCard from "@/components/ui/CertificationCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { certifications } from "@/data/certifications";

export default function Certifications() {
  return (
    <section
      id="certifications"
      aria-label="Certifications"
      className="scroll-mt-6 px-6 py-24 sm:scroll-mt-[-8px] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            number="05"
            label="CERTIFICATIONS"
            title="Committed to continuous learning."
            description="Certifications and professional training that complement my academic and technical experience."
          />
        </Reveal>

        <ul className="grid gap-4 md:auto-rows-fr md:grid-cols-2">
          {certifications.map((item, index) => (
            <li key={item.id} className="min-w-0">
              <Reveal delay={(index % 2) * 0.06} className="h-full">
                <CertificationCard item={item} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
