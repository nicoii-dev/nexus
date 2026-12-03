import About from "./About";
import Resume from "./Resume";
import Projects from "./Projects";

export default function Main() {
  return (
    <div className="wrap pb-24 sm:pb-32 space-y-0">
      <About />
      <Resume />
      <Projects />
    </div>
  );
}
