import Skeleton from "@/modules/properties/components/atoms/Skeleton";

export default function Loading() {
  return (
    <div className="min-h-screen bg-background px-4 py-8">
      <div className="mx-auto grid max-w-6xl gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 6 }, (_, i) => <Skeleton key={i} className="h-80" />)}
      </div>
    </div>
  );
}
