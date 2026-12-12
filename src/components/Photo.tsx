import Image from "next/image";

type Props = {
  src?: string;
  alt: string;
  label?: string; // shown on the placeholder until a real photo is added
  className?: string;
  priority?: boolean;
  sizes?: string;
  grayscale?: boolean;
};

/** Shows a photo if `src` is set, otherwise a raw, stencil-style placeholder. */
export default function Photo({ src, alt, label, className = "", priority, sizes = "(max-width: 768px) 100vw, 50vw", grayscale }: Props) {
  if (src) {
    return (
      <div className={`relative overflow-hidden bg-coal ${className}`}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={`object-cover ${grayscale ? "grayscale contrast-125" : ""}`} />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative flex items-center justify-center overflow-hidden bg-coal ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(135deg, transparent 0 14px, rgba(239,236,230,0.035) 14px 15px)" }}
    >
      <span className="font-display text-[22vw] leading-none text-paper/[0.06] select-none sm:text-[7rem]">L&amp;F</span>
      {label && (
        <span className="absolute bottom-3 left-3 bg-paper px-2 py-1 font-mono text-[10px] font-bold tracking-widest text-ink uppercase">{label}</span>
      )}
    </div>
  );
}
