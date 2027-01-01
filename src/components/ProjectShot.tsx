import Image from "next/image";
import type { Project } from "@/lib/projects";

/** Project screen in a cropped frame; the image zooms out to fit as it scrolls in. */
export function ProjectShot({
  image,
  sizes,
}: {
  image: NonNullable<Project["image"]>;
  sizes: string;
}) {
  return (
    <div className="shot">
      <Image src={image.src} alt={image.alt} sizes={sizes} placeholder="blur" />
    </div>
  );
}
