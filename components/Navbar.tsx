import { me } from "@/lib/data";

export default function Navbar() {
  return (
    <header className="navbar">
      <b>{me.name}</b>
      <nav aria-label="Main">
        <a href="#work">Work</a>
        <a href="#journey">Journey</a>
        <a href="#skills">Skills</a>
        <a href="#contact" className="button">
          Contact me
        </a>
      </nav>
    </header>
  );
}
