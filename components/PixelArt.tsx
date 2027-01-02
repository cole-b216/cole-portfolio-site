import Image from "next/image";

type PixelArtProps = { name: string; size: number };

// Renders from /public/art/<name>.png
export default function PixelArt({ name, size }: PixelArtProps) {
  return (
    <Image
        className="pixel"
        src={`/art/${name}.png`}
        alt=""
        width={size}
        height={size}
        unoptimized
    />
  );
}