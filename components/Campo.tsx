import Image from "next/image";
import aerea from "@/assets/images/campo-aerea.jpg";
import { site } from "@/lib/site";
import styles from "./Campo.module.css";
import { CopyCoordinates } from "./CopyCoordinates";

export function Campo() {
  const { designators, length, coordinates } = site.runway;

  return (
    <section id="campo" className={styles.section}>
      <figure className={styles.map}>
        <div className={styles.stage}>
          <Image
            src={aerea}
            alt="Foto aerea del campo di volo: la pista corre tra i campi coltivati e la Dora Baltea, l’hangar è vicino al lago"
            sizes="(max-width: 1280px) 100vw, 62vw"
            placeholder="blur"
          />
          {/* Tracciato sui marker reali visibili nella foto (viewBox = pixel della foto). */}
          <svg viewBox="0 0 1166 960" aria-hidden="true">
            <path
              className={styles.strip}
              d="M870 627 910 627 1051 196 1020 197Z"
            />
            <path className={styles.axis} pathLength={1} d="M836 622 986 192" />
            <path
              className={styles.tick}
              d="M824 618 848 626M974 188 998 196"
            />
          </svg>
          <span
            className={styles.number}
            style={{ left: "76.4%", top: "69.6%" }}
          >
            {designators[0]}
          </span>
          <span className={styles.number} style={{ left: "92.5%", top: "17%" }}>
            {designators[1]}
          </span>
          <span className={styles.label} style={{ left: "70%", top: "42%" }}>
            oltre 800 m
          </span>
          <span
            className={styles.label}
            style={{ left: "17.5%", top: "61.5%" }}
          >
            Hangar
          </span>
          <span className={styles.river} style={{ left: "88.5%", top: "61%" }}>
            Dora Baltea
          </span>
        </div>
      </figure>

      <div className={styles.copy}>
        <h2>Decollo perfetto</h2>
        <dl className={styles.data}>
          <div>
            <dt>Pista</dt>
            <dd className={styles.big}>{designators.join("/")}</dd>
          </div>
          <div>
            <dt>Lunghezza</dt>
            <dd>{length}</dd>
          </div>
          <div>
            <dt>Spazio</dt>
            <dd>Ampio, ideale per ogni manovra</dd>
          </div>
          <div>
            <dt>Fondo</dt>
            <dd>Eccellente drenaggio delle acque</dd>
          </div>
          <div>
            <dt>Meteo</dt>
            <dd>Posizione favorevole tutto l’anno</dd>
          </div>
          <div>
            <dt>Coordinate</dt>
            <dd>
              {coordinates}
              <CopyCoordinates value={coordinates} />
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
