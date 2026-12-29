import Image from "next/image";
import tramonto from "@/assets/images/tramonto.jpg";
import { site, telHref } from "@/lib/site";
import styles from "./Contatti.module.css";

export function Contatti() {
  const { address, email, mapsUrl, president } = site;

  return (
    <footer id="contatti" className={styles.section}>
      <Image
        src={tramonto}
        alt="Un ultraleggero in volo al tramonto sopra le colline"
        sizes="(max-width: 700px) 180vw, 100vw"
        placeholder="blur"
        className={styles.photo}
      />
      <div className={styles.copy}>
        <h2>Raggiungici</h2>
        <p>
          Contattaci per prenotazioni, informazioni e per condividere la
          passione per il volo.
        </p>
        <address className={styles.contacts}>
          <div>
            <h3>{president.name}</h3>
            <span>{president.role}</span>
            <a href={telHref(president.phone)}>{president.phone}</a>
          </div>
          <div>
            <h3>Email</h3>
            <a href={`mailto:${email}`}>{email}</a>
          </div>
          <div>
            <h3>Il campo</h3>
            <span>
              {address.street}
              <br />
              {address.postalCode} {address.city} ({address.province})
            </span>
            <a href={mapsUrl} target="_blank" rel="noopener noreferrer">
              Apri in Google Maps
            </a>
          </div>
        </address>
      </div>
      <p className={styles.sign}>
        {site.name}, {address.city}
      </p>
    </footer>
  );
}
