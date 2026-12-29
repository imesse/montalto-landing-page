import Image from "next/image";
import serra from "@/assets/images/campo-serra.jpg";
import styles from "./Territorio.module.css";

export function Territorio() {
  return (
    <section className={styles.section}>
      <Image
        src={serra}
        alt="Un ultraleggero arancione parcheggiato a bordo pista sotto un cielo limpido, con la collina sullo sfondo"
        sizes="(max-width: 700px) 170vw, 100vw"
        placeholder="blur"
        className={styles.photo}
      />
      <div className={styles.copy}>
        <h2>Panorama mozzafiato, voli senza confini</h2>
        <div className={styles.text}>
          <p>
            Tra la Serra Morenica e le montagne della Cavallaria e di Andrate,
            il nostro territorio accoglie chi vola con un’impronta unica.
          </p>
          <p>
            Un’area ideale per volo a vela, VDS e aviazione generale, con
            collegamenti rapidi a club d’eccellenza.
          </p>
        </div>
      </div>
    </section>
  );
}
