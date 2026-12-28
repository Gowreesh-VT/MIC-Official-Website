import Image from "next/image";
import styles from "../about.module.css";
import { CHERRY } from "../data";

interface InfoCardProps {
  id: string;
  title: string;
  text: string;
  frame: string;
}

export default function InfoCard({ id, title, text, frame }: InfoCardProps) {
  return (
    <section
      aria-labelledby={id}
      className={`relative mx-auto w-full max-w-lg px-3 pb-4 pt-5 text-center text-black md:px-4 lg:max-w-none lg:px-2 xl:px-3 ${styles.card}`}
      style={{ borderImageSource: `url(${frame})` }}
    >
      <Image src={CHERRY} alt="" width={70} height={89} className="absolute -left-6 -top-10 h-auto w-11 xl:w-[52px]" />
      <h2 id={id} className="font-press-start text-sm uppercase leading-normal xl:text-base">
        {title}
      </h2>
      <p className="mt-3 font-ibm-plex-mono text-sm font-semibold leading-relaxed">{text}</p>
    </section>
  );
}
