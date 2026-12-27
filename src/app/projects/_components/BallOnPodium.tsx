import Image from "next/image";
import { motion } from "framer-motion";
import SanityImage from "@/components/site/SanityImage";

interface BallOnPodiumProps {
  src: string;
  /** Plays the shake and flash, then calls onOpened. */
  opening?: boolean;
  onOpened?: () => void;
  empty?: boolean;
}

/** A closed Pokéball resting on its podium. Fills the width of its parent. */
export default function BallOnPodium({ src, opening = false, onOpened, empty = false }: BallOnPodiumProps) {
  // Projects bring their ball from Sanity; the empty slots use the one in /public.
  const BallImage = src.startsWith("/") ? Image : SanityImage;

  return (
    <span className={`relative block w-full ${empty ? "brightness-90 grayscale" : ""}`}>
      <span
        className={`relative z-10 mx-auto block aspect-[190/178] w-[88%] ${
          empty ? "" : "transition-transform duration-150 group-hover:-translate-y-1.5"
        }`}
      >
        <motion.span
          className="absolute inset-0 block origin-bottom"
          initial={false}
          animate={
            opening
              ? { rotate: [0, -15, 15, -10, 10, -5, 5, 0], y: [0, -4, 2, -2, 1, 0, 0, 0] }
              : { rotate: 0, y: 0 }
          }
          transition={{ duration: opening ? 0.6 : 0, ease: "easeInOut" }}
          onAnimationComplete={() => {
            if (opening) onOpened?.();
          }}
        >
          <BallImage src={src} alt="" fill sizes="190px" loading="eager" className="object-contain object-bottom" />
        </motion.span>
        {opening && (
          <motion.span
            className="absolute inset-0 block rounded-full bg-white"
            initial={{ scale: 0, opacity: 0.95 }}
            animate={{ scale: 1.5, opacity: 0 }}
            transition={{ duration: 0.35, delay: 0.3, ease: "easeOut" }}
          />
        )}
      </span>
      <Image
        src="/images/projects_page_new/Podium.png"
        alt=""
        width={260}
        height={74}
        loading="eager"
        className="-mt-[9%] block h-auto w-full"
      />
    </span>
  );
}
