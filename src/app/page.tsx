import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />

        <section
          id="about"
          className="flex min-h-screen scroll-mt-28 items-center justify-center bg-surface"
        >
          <h2 className="text-4xl font-bold">About Me</h2>
        </section>

        <section
          id="experience"
          className="flex min-h-screen scroll-mt-28 items-center justify-center"
        >
          <h2 className="text-4xl font-bold">Experience</h2>
        </section>

        <section
          id="projects"
          className="flex min-h-screen scroll-mt-28 items-center justify-center bg-surface"
        >
          <h2 className="text-4xl font-bold">Projects</h2>
        </section>

        <section
          id="contact"
          className="flex min-h-screen scroll-mt-28 items-center justify-center"
        >
          <h2 className="text-4xl font-bold">Contact</h2>
        </section>

      </main>
    </>
  );
}
