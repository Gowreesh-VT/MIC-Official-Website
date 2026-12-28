import Image from "next/image";
import { PixelBird } from "@/components/site/Scene";

const SPRITES =
  "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white";

function Creature({ id, className }: { id: number; className: string }) {
  return (
    <Image
      src={`${SPRITES}/${id}.png`}
      alt=""
      width={96}
      height={96}
      unoptimized
      className={`pointer-events-none select-none [image-rendering:pixelated] ${className}`}
    />
  );
}

/** Wide screens: the creatures stand in the bushes beside the shelf, behind the content. */
export function SkyDecor() {
  return (
    <div aria-hidden="true" className="hidden lg:block">
      <PixelBird className="z-10 lg:w-20" style={{ right: "13%", top: "15%" }} />
      <div className="absolute bottom-[17%] left-[5%] z-10 w-36 animate-bob">
        <Creature id={25} className="w-full -scale-x-100" />
      </div>
      <Creature id={40} className="absolute bottom-[9%] right-[5%] z-10 w-36" />
    </div>
  );
}

/** Small screens have no room beside the shelf, so the same creatures close the page instead. */
export function CreatureRow() {
  return (
    <div aria-hidden="true" className="mx-auto mt-4 flex max-w-[420px] items-end justify-between lg:hidden">
      <Creature id={25} className="w-28 -scale-x-100" />
      <PixelBird className="!relative mb-12 !w-12" />
      <Creature id={40} className="w-28" />
    </div>
  );
}
