import Image from "next/image";
import eliano from "@/assets/images/eliano-pavani.jpg";
import { site, telHref } from "@/lib/site";
import styles from "./Scuola.module.css";

export function Scuola() {
  return (
    <section id="scuola" className={styles.section}>
      <Image
        src={eliano}
        alt="Eliano Pavani in hangar, pollice alzato davanti a un ultraleggero arancione"
        sizes="(max-width: 900px) 100vw, 55vw"
        placeholder="blur"
        className={styles.photo}
      />
      <div className={styles.copy}>
        <h2>Scuola VDS</h2>
        <p>
          Eliano Pavani, con migliaia di ore di volo, ha trasformato la passione
          in licenze per centinaia di studenti, ispirando il futuro del VDS.
        </p>
        <div className={styles.actions}>
          <a
            className="button button-solid"
            href={telHref(site.president.phone)}
          >
            Chiama il club
          </a>
          <a className="button button-line" href={`mailto:${site.email}`}>
            Scrivi una mail
          </a>
        </div>
      </div>
    </section>
  );
}
