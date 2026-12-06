
import Navbar from "@/components/layout/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <section
          id="home"
          className="flex min-h-screen flex-col items-center justify-center gap-6 px-6 pt-28"
        >
          <p className="font-mono text-sm tracking-widest text-accent">
            HELLO, WORLD
          </p>

          <h1 className="text-center text-4xl font-bold sm:text-6xl">
            Sathsarani Amarasinghe
          </h1>

          <p className="text-center text-xl text-secondary">
            Software Engineering & Agentic AI
          </p>
        </section>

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
