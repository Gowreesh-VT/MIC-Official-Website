/** Shown when a Sanity collection has no published documents. */
export default function EmptyState({ title = "Nothing here yet", text }: { title?: string; text?: string }) {
  return (
    <div className="mx-auto mt-6 max-w-lg rounded-[10px] border-4 border-black bg-[#FFDED6] px-5 py-10 text-center text-black">
      <h2 className="font-press-start text-sm leading-relaxed md:text-base">{title}</h2>
      {text && <p className="mt-3 text-balance font-ibm-plex-mono text-sm leading-relaxed md:text-base">{text}</p>}
    </div>
  );
}
