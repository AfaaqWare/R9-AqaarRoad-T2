import Image from "next/image";
import { HomeIcon } from "../atoms/Icons";

export default function PropertyImage({ src, alt, priority }: { src: string | null; alt: string; priority?: boolean }) {
  if (!src) {
    return (
      <div className="grid h-full place-items-center text-muted-foreground">
        <HomeIcon className="size-12" />
      </div>
    );
  }

  return (
    <Image src={src} alt={alt} fill priority={priority}
      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
      className="object-cover transition duration-500 group-hover:scale-105" />
  );
}
