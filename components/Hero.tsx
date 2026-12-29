import Image from "next/image";
import valle from "@/assets/images/hero-valle.jpg";
import { site } from "@/lib/site";
import styles from "./Hero.module.css";

const links = [
  ["Volare", "#volare"],
  ["Scuola", "#scuola"],
  ["Campo", "#campo"],
  ["Club", "#club"],
  ["Contatti", "#contatti"],
] as const;

// La scena è larga quanto lo schermo, o più larga se lo schermo è verticale.
const sizes = "max(100vw, 94vh)";

export function Hero() {
  return (
    <header className={styles.hero}>
      <div className={styles.scene}>
        <Image
          src={valle}
          alt="La pianura della Dora Baltea vista dall’alto, con le montagne alle porte della Valle d’Aosta"
          sizes={sizes}
          preload
          placeholder="blur"
          className={styles.layer}
        />
        <h1 className={styles.title}>
          <span className={styles.rise}>
            <span>Avioclub</span> <span>Montalto</span>
          </span>
        </h1>
        {/* Stessa foto, ritagliata sulla cresta: le montagne passano davanti al titolo. */}
        <Image
          src={valle}
          alt=""
          sizes={sizes}
          loading="eager"
          className={`${styles.layer} ${styles.ridge}`}
        />
      </div>

      <nav className={styles.nav} aria-label="Sezioni">
        {links.map(([label, href]) => (
          <a key={href} href={href}>
            {label}
          </a>
        ))}
      </nav>

      <div className={styles.intro}>
        <p>{site.tagline}</p>
        <div className={styles.actions}>
          <a className="button button-solid" href="#contatti">
            Contattaci
          </a>
          <a className="button button-line" href="#campo">
            Guarda la pista
          </a>
        </div>
      </div>
    </header>
  );
}
