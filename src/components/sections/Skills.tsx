import Image from "next/image";
import { LuCodeXml } from "react-icons/lu";

import BentoCard from "@/components/ui/BentoCard";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { skillCategories } from "@/data/skills";
import styles from "./Skills.module.css";

export default function Skills() {
  return (
    <section
      id="skills"
      aria-label="Technical skills"
      className="scroll-mt-6 px-6 py-24 sm:scroll-mt-[-8px] sm:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            number="04"
            label="TECHNICAL TOOLKIT"
            title="Tools behind the work."
            description="Languages, frameworks and technologies I use to build intelligent and reliable software systems."
          />
        </Reveal>

        <div className={styles.grid}>
          {skillCategories.map(({ title, icon: Icon, wide, technologies }, index) => (
            <Reveal
              key={title}
              delay={index * 0.06}
              className={wide ? styles.wide : "min-w-0"}
            >
              <BentoCard className={styles.card}>
                <h3 className="relative mb-5 flex items-center gap-3 text-lg font-semibold tracking-tight sm:text-xl">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-primary/30 bg-primary/10 text-accent">
                    <Icon size={22} aria-hidden="true" />
                  </span>
                  {title}
                </h3>
                <ul className={styles.tiles}>
                  {technologies.map(({ name, icon: Logo = LuCodeXml, logo, color }) => (
                    <li key={name} className={styles.item}>
                      {logo ? (
                        <Image src={logo} alt="" width={84} height={28} />
                      ) : (
                        <Logo aria-hidden="true" color={color} />
                      )}
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </BentoCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
