import Image from "next/image";
import cockpit from "@/assets/images/cockpit.jpg";
import ultraleggero from "@/assets/images/ultraleggero-giallo.jpg";
import styles from "./Volare.module.css";

export function Volare() {
  return (
    <section id="volare" className={styles.section}>
      <h2 className={styles.heading}>Dall’ultraleggero all’aliante</h2>

      <article className={styles.vds}>
        <Image
          src={ultraleggero}
          alt="Un pilota del club appoggiato al suo ultraleggero giallo, sul prato del campo"
          sizes="(max-width: 800px) 100vw, 42vw"
          placeholder="blur"
        />
        <h3>ULM e VDS</h3>
        <p>
          Scopri il fascino del volo libero: dove il VDS trasforma il cielo in
          pura emozione.
        </p>
      </article>

      <article className={styles.generale}>
        <Image
          src={cockpit}
          alt="Dalla cabina di un aereo pronto al decollo: strumenti, elica in moto e prato davanti"
          sizes="(max-width: 800px) 100vw, 52vw"
          placeholder="blur"
        />
        <h3>Aviazione generale, a motore e a vela</h3>
        <p>
          Vola oltre i confini con l’aviazione generale, dove innovazione e
          passione plasmano ogni decollo.
        </p>
      </article>
    </section>
  );
}
