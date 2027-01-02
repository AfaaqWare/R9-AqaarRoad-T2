
"use client";

import { useRef, useState } from "react";
import VideoUrlInput from "../molecules/AddPropertyImages/VideoUrlInput";
import ImageGallery from "../molecules/AddPropertyImages/ImageGallery";
import ImageDropzone from "../molecules/AddPropertyImages/ImageDropzone";
import Header from "../molecules/AddPropertyImages/Header";

type UploadedImage = {
  id: string;
  file: File;
  preview: string;
};

export default function AddPropertyImages() {
  const [images, setImages] = useState<UploadedImage[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  function handleFilesSelected(files: FileList | null) {
    if (!files) return;

    const selected = Array.from(files).filter(
      (file) =>
        ["image/png", "image/jpeg", "image/webp"].includes(file.type) &&
        file.size <= 10 * 1024 * 1024
    );

    setImages((prev) => {
      const available = 20 - prev.length;

      const newImages = selected.slice(0, available).map((file) => ({
        id: crypto.randomUUID(),
        file,
        preview: URL.createObjectURL(file),
      }));

      return [...prev, ...newImages];
    });
  }

  function removeImage(id: string) {
    setImages((prev) => {
      const image = prev.find((item) => item.id === id);

      if (image) URL.revokeObjectURL(image.preview);

      return prev.filter((item) => item.id !== id);
    });
  }

  return (
    <div className="flex w-full flex-col gap-8">
      <Header />

      <ImageDropzone onFilesSelected={handleFilesSelected} />

      <ImageGallery
        images={images}
        onAdd={() => fileInputRef.current?.click()}
        onRemove={removeImage}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/png,image/jpeg,image/webp"
        multiple
        className="hidden"
        onChange={(e) => handleFilesSelected(e.target.files)}
      />

      <VideoUrlInput/>
    </div>
  );
}
