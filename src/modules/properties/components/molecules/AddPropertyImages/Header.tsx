export default function Header() {
  return (
    <div className="mr-0 flex flex-col gap-3 text-right sm:mr-12 lg:mr-28">
      <h2 className="font-bold text-foreground">
        صور العقار
      </h2>

      <p className="text-sm text-muted-foreground">
        أضف من 5 إلى 20 صورة عالية الجودة. الصور الجيدة تزيد فرص البيع بنسبة 80%.
      </p>
    </div>
  );
}