type ImageDropzoneProps = {
  onFilesSelected: (files: FileList | null) => void;
};

export default function ImageDropzone({
  onFilesSelected,
}: ImageDropzoneProps) {
  return (
    <div className="flex w-full flex-col items-center justify-center">
      <label className="flex w-full max-w-2xl cursor-pointer flex-col items-center justify-center gap-4 rounded-2xl border-2 border-dashed border-amber-300 px-4 py-10 sm:px-6 sm:py-12">

        <h3 className="text-center font-bold text-foreground">
          اسحب الصور هنا أو اضغط للرفع
        </h3>

        <p className="text-center text-sm text-muted-foreground">
          PNG, JPG, WEBP — حد أقصى 10 ميجا للصورة
        </p>

        <span className="rounded-lg bg-blue-dark-hover px-5 py-3 text-center text-sm text-white sm:px-6">
          اختر من جهازك
        </span>

        <input
          type="file"
          accept="image/png,image/jpeg,image/webp"
          multiple
          className="hidden"
          onChange={(e) => onFilesSelected(e.target.files)}
        />
      </label>
    </div>
  );
}