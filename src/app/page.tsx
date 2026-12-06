import Hero from "@/components/sections/Hero";
import Navbar from "@/components/layout/Navbar";
import About from "@/components/sections/About";
import Experience from "@/components/sections/Experience";
import Projects from "@/components/sections/Projects";

export default function Home() {
  return (
    <>
      <Navbar />

      <main>

        <Hero />
        <About />
        <Experience />
        <Projects />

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
