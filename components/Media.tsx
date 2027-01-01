import Image from "next/image";

type MediaProps = { src: string; alt: string; };

export default function Media({ src, alt }: MediaProps) {
    if (!src) return <div className="media empty">Add media for {alt}</div>;
    if (/\.(mp4|webm)$/.test(src)) {
        return (
            <video 
                className="media"
                src={src}
                aria-label={alt}
                autoPlay
                muted
                loop
                playsInline
                controls
                />
        );
    }
    return (
        <div className="media">
            <Image src={src} alt={alt} fill sizes="(max-width: 48rem) 100vw, 50vw" />
        </div>
    );
}