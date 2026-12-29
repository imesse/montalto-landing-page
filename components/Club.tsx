import Image from "next/image";
import aTerra from "@/assets/images/club-a-terra.jpg";
import albatros from "@/assets/images/club-albatros.jpg";
import coppia from "@/assets/images/club-coppia.jpg";
import inQuota from "@/assets/images/club-in-quota.jpg";
import selfie from "@/assets/images/club-selfie.jpg";
import styles from "./Club.module.css";

const rows = [
  [
    { src: coppia, alt: "Due persone con le cuffie in cabina su un ultraleggero giallo" },
    { src: inQuota, alt: "Due piloti sorridono in volo, uno con il cappellino dell’Avio Club Montalto Dora" },
  ],
  [
    { src: albatros, alt: "Un pilota saluta dalla cabina aperta di un Albatros bianco e verde" },
    { src: aTerra, alt: "Due amici seduti a bordo di un ultraleggero rosso fermo sul prato" },
    { src: selfie, alt: "Due piloti in cuffia durante un volo" },
  ],
];

export function Club() {
  return (
    <section id="club" className={styles.section}>
      <div className={styles.intro}>
        <h2>In volo insieme</h2>
        <p>
          Voliamo uniti, trasformando ogni decollo in un’emozione condivisa e in
          un’amicizia che ci guida.
        </p>
      </div>
      {rows.map((row) => (
        <div key={row[0].alt} className={styles.row}>
          {row.map(({ src, alt }) => (
            // flex-grow = proporzioni della foto: stessa altezza in riga, nessun ritaglio.
            <div key={alt} style={{ flexGrow: src.width / src.height }}>
              <Image
                src={src}
                alt={alt}
                sizes="(max-width: 700px) 100vw, 52vw"
                placeholder="blur"
              />
            </div>
          ))}
        </div>
      ))}
    </section>
  );
}
