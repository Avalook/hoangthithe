import Image from "next/image";
import { clsx } from "@/lib/clsx";

export function Figure({
  src,
  alt = "",
  className,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  position,
}: {
  src: string;
  alt?: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
}) {
  return (
    <div className={clsx("relative overflow-hidden bg-surface", className)}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className="object-cover"
        style={position ? { objectPosition: position } : undefined}
      />
    </div>
  );
}
