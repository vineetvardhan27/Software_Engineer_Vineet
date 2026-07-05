import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import CompetitiveProgramming from "@/components/CompetitiveProgramming";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <CompetitiveProgramming />
      </main>
      <Footer />
    </>
  );
};

export default Index;
