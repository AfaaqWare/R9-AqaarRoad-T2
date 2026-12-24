"use client";

export default function PropertiesError({ reset }: { error: Error; reset: () => void }) {
  return (
    <div dir="rtl" className="grid min-h-[60vh] place-content-center gap-4 text-center">
      <p>تعذر تحميل العقارات.</p>
      <button onClick={reset} className="rounded-lg bg-[#b7a466] px-6 py-2 font-bold text-white">
        حاول مرة أخرى
      </button>
    </div>
  );
}
