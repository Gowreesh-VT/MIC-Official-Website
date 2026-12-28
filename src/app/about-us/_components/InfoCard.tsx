import Image from "next/image";
import type { CSSProperties } from "react";
import styles from "../about.module.css";

interface InfoCardProps {
  id: string;
  title: string;
  text: string;
  frame: string;
  /** Place in the row, for the order the cards pop in. */
  index: number;
}

export default function InfoCard({ id, title, text, frame, index }: InfoCardProps) {
  return (
    <section
      aria-labelledby={id}
      className={`relative mx-auto w-full max-w-lg px-3 pb-4 pt-5 text-black md:px-4 lg:max-w-none lg:px-2 xl:px-3 ${styles.card} ${styles.pop} ${index ? styles.onScroll : ""}`}
      style={{ borderImageSource: `url(${frame})`, "--i": index } as CSSProperties}
    >
      <Image src="/images/about_us_assets/cherry.svg" alt="" width={70} height={89} className={`absolute -left-6 -top-10 h-auto w-11 xl:w-[52px] ${styles.cherry}`} />
      <h2 id={id} className="text-center font-press-start text-sm uppercase leading-normal xl:text-base">
        {title}
      </h2>
      <p className="mt-3 font-ibm-plex-mono text-sm font-semibold leading-relaxed">{text}</p>
    </section>
  );
}
