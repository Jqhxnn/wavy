import Image from "next/image";
import Link from "next/link";

export default function Test() {
  return (
    <main>
      <section className="hero" id="home">
        {/* Image src https://images.unsplash.com/photo-1617994452722-4145e196248b?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D*/}
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          className="hero-background"
        />
        <nav className="navbar">
          <Link href="/">Wavy Template</Link>
          <ul>
            <li>
              <a href="/" className="nav-link">Home</a>
            </li>
            <li>
              <a href="/test" className="nav-link">Test</a>
            </li>
            <li>
              <a href="#contact" className="nav-link">Contact</a>
            </li>
          </ul>
        </nav>
        <section className="hero-content">
          <h1 className="text-4xl font-bold text-center mt-8">Welcome to <span className="gradient-text">Wavy Template</span></h1>
          <p className="text-center mt-4">This is a simple template with a wavy design.</p>
        </section>
        <div className="wavy-background">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
            <path fill="#5899E2" d="M0,192L48,202.7C96,213,192,235,288,250.7C384,267,480,277,576,256C672,235,768,181,864,144C960,107,1056,85,1152,80C1248,75,1344,85,1392,90.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </svg>
        </div>
      </section>
      <section className="content" id="about">
        <h2 className="text-3xl font-bold text-center mt-8">Heading 1</h2>
        <p className="text-left mt-4">
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
          Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
        </p>
      </section>
      <div className="section-divider">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,160L60,181.3C120,203,240,245,360,234.7C480,224,600,160,720,165.3C840,171,960,245,1080,245.3C1200,245,1320,171,1380,133.3L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
        </svg>
      </div>
      <section className="next-section" id="explore">
        <div className="explore-layout">
          <div className="explore-text">
            <h2 className="text-3xl font-bold">Heading 2</h2>
            <p className="text-left mt-4">
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet.
              Lorem ipsum dolor sit amet, consetetur sadipscing elitr, sed diam nonumy eirmod tempor invidunt ut labore et dolore magna aliquyam erat, sed diam voluptua. At vero eos et accusam et justo duo dolores et ea rebum. Stet clita kasd gubergren, no sea takimata sanctus est Lorem ipsum dolor sit amet
            </p>
          </div>
          {/* Image src https://upload.wikimedia.org/wikipedia/commons/e/ea/Wave_frequency.gif?utm_source=de.wikipedia.org&utm_campaign=index&utm_content=original */}
          <img src="/images/frequenz.gif" alt="Frequenz" className="bild" />
        </div>
      </section>
      <div className="section-divider section-divider--footer">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,256L48,240C96,224,192,192,288,186.7C384,181,480,203,576,229.3C672,256,768,288,864,266.7C960,245,1056,171,1152,160C1248,149,1344,203,1392,229.3L1440,256L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
        </svg>
      </div>
      <footer className="footer" id="contact">
        <div className="footer-content">
          <div className="footer-brand">
            <a className="footer-logo" href="#home">Wavy Template</a>
            <p className="footer-text">This is a simple template with a wavy design.</p>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <h2>Explore</h2>
            <ul>
              <li><a className="footer-link" href="/">Home</a></li>
              <li><a className="footer-link" href="/test">Test</a></li>
              <li><a className="footer-link" href="#explore">More to Explore</a></li>
              <li><a className="footer-link" href="#contact">Contact</a></li>
            </ul>
          </nav>
          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} Wavy Template</span>
          </div>
        </div>
      </footer>
    </main>
  )
}