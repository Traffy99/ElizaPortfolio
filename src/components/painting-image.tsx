export function PaintingImage({
  src,
  alt,
  priority = false,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="bg-[#e6dece] p-3 sm:p-4">
      {/* Catalog files are SVG paintings. The image optimizer does not resize them. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        className="h-auto w-full"
        fetchPriority={priority ? "high" : "auto"}
      />
    </div>
  );
}
