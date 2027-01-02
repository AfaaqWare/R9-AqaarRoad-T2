export default function VideoUrlInput() {
  return (
    <div className="flex w-full flex-col items-center justify-center gap-3">
      <h3 className="w-full max-w-2xl text-right font-bold text-foreground">
        رابط فيديو (اختياري)
      </h3>

      <input
        type="url"
        className="w-full max-w-2xl rounded-md border border-amber-300 px-2 py-3 outline-none focus:border-blue-dark-hover"
      />
    </div>
  );
}