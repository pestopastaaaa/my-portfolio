import "./Sticker.css";

type StickerProps = {
    src: string;
    alt?: string;
    className?: string;
};

export default function Sticker({
    src,
    alt = "",
    className ='',
}: StickerProps) {
    return (
        <img
            src={src}
            alt={alt}
            aria-hidden={alt === ""}
            className={`sticker ${className}`}
        />
    );
}