import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero">
        <Image
          src="/images/hero.webp"
          alt=""
          fill
          priority
          className="hero__background"
        />
        <nav className="navbar">
          <Link href="/">Wavy Template</Link>
          <ul>
            <li>
              <a href="#" className="nav-link">Home</a>
            </li>
            <li>
              <a href="#" className="nav-link">About</a>
            </li>
            <li>
              <a href="#" className="nav-link">Contact</a>
            </li>
          </ul>
        </nav>
        <section className="hero__content">
          <h1 className="text-4xl font-bold text-center mt-8">Welcome to <span className="gradient-text">Wavy Template</span></h1>
          <p className="text-center mt-4">This is a simple template with a wavy design.</p>
        </section>
        <div className="wavy-background">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" aria-hidden="true">
            <path fill="#CACC90" d="M0,192L48,202.7C96,213,192,235,288,250.7C384,267,480,277,576,256C672,235,768,181,864,144C960,107,1056,85,1152,80C1248,75,1344,85,1392,90.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z" />
          </svg>
        </div>
      </section>
      <section className="content">
        <h2 className="text-3xl font-bold text-center mt-8">About This Template</h2>
        <p className="text-center mt-4">This template is designed to be simple and easy to use. You can customize it to fit your needs.</p>
      </section>
      <div className="section-divider">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" aria-hidden="true">
          <path d="M0,160L60,181.3C120,203,240,245,360,234.7C480,224,600,160,720,165.3C840,171,960,245,1080,245.3C1200,245,1320,171,1380,133.3L1440,96L1440,0L1380,0C1320,0,1200,0,1080,0C960,0,840,0,720,0C600,0,480,0,360,0C240,0,120,0,60,0L0,0Z" />
        </svg>
      </div>
      <section className="next-section">
        <h2 className="text-3xl font-bold text-center">More to Explore</h2>
        <p className="text-center mt-4">Add your next section content here.</p>
      </section>

    </main>
  );
}
