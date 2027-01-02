import Image from "next/image";
import { Plus, X } from "lucide-react";

type ImageGalleryProps = {
  images: { id: string; file: File; preview: string }[];
  onAdd: () => void;
  onRemove: (id: string) => void;
};

export default function ImageGallery({
  images,
  onAdd,
  onRemove,
}: ImageGalleryProps) {
  return (
    <div className="mr-0 flex w-full max-w-2xl flex-col gap-4 sm:mr-12 lg:mr-28">
      <div className="flex w-full justify-between gap-3">
        <h3 className="font-bold text-foreground">
          الصور المرفوعة ({images.length}/20)
        </h3>

        <p className="text-sm text-muted-foreground">
          اسحب لإعادة الترتيب
        </p>
      </div>

      <div className="flex w-full flex-wrap items-center gap-3">
        {images.map((image) => (
          <div key={image.id} className="relative shrink-0">
            <Image
              src={image.preview}
              alt={image.file.name}
              width={96}
              height={80}
              unoptimized
              className="h-20 w-24 rounded-xl object-cover"
            />

            <button
              type="button"
              onClick={() => onRemove(image.id)}
              className="absolute -right-2 -top-2 rounded-full bg-red-500 p-1 text-white"
            >
              <X size={14} />
            </button>
          </div>
        ))}

        {images.length < 20 && (
          <button
            type="button"
            onClick={onAdd}
            className="mr-auto flex h-20 w-24 shrink-0 items-center justify-center rounded-xl border-2 border-dashed border-foreground"
          >
            <Plus size={24} />
          </button>
        )}
      </div>
    </div>
  );
}