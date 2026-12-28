import Image from "next/image";
import { getSocials } from "@/sanity/lib/content";
import styles from "../about.module.css";
import Ghost from "./Ghost";

/** Purple contact box with a ghost on each side (above it on phones). */
export default async function ContactPanel({ title }: { title: string }) {
  const socials = await getSocials();
  return (
    <div className="mx-auto grid w-full max-w-3xl grid-cols-2 items-center gap-x-6 gap-y-2 sm:grid-cols-[auto_minmax(0,1fr)_auto] lg:gap-x-8">
      <Ghost colour="pink" delay={0.5} className="ml-4 sm:ml-0" />
      <Ghost colour="red" delay={1.5} className="mr-4 justify-self-end sm:order-last sm:mr-0" />
      <section
        aria-labelledby="contact-us"
        className={`col-span-2 px-2 pb-4 pt-3 text-center sm:col-span-1 ${styles.contact} ${styles.pop} ${styles.onScroll} [--i:3]`}
      >
        <h2 id="contact-us" className="font-press-start text-base text-white md:text-xl">
          {title}
        </h2>
        <ul className="mt-4 flex justify-center gap-6">
          {socials.map(({ id, label, href, icon }) => {
            const external = href.startsWith("http");
            return (
              <li key={id}>
                <a
                  href={href}
                  aria-label={external ? `${label} (opens in a new tab)` : label}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="block w-[52px] shadow-[6px_6px_0_#000] transition-transform duration-200 hover:-translate-y-1 hover:scale-110"
                >
                  <Image src={icon} alt="" width={73} height={69} className="h-auto w-full" />
                </a>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
