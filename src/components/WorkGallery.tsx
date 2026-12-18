import Image from "next/image";

export default function WorkGallery({
  images,
  alt,
  emptyLabel,
}: {
  images: string[];
  alt: string;
  emptyLabel: string;
}) {
  return (
    <div className="max-w-5xl mx-auto px-6 pb-16">
      {images.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {images.map((src) => (
            <div key={src} className="relative aspect-square rounded-[16px] overflow-hidden border border-border bg-surface">
              <Image
                src={src}
                alt={alt}
                fill
                loading="lazy"
                sizes="(max-width: 640px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-[20px] border border-dashed border-border/70 py-16 flex items-center justify-center">
          <span className="text-text-faint text-sm">{emptyLabel}</span>
        </div>
      )}
    </div>
  );
}
