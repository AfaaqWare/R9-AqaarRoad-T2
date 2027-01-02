
import PropertyDetailsView from "@/modules/guest/components/organisms/property-details/PropertyDetailsView";

export const instant = false;

interface PropertyDetailsPageProps {
  params: Promise<{ id: string }>;
}

export default async function PropertyDetailsPage({
  params,
}: PropertyDetailsPageProps) {
  const { id } = await params;

  return <PropertyDetailsView id={id} />;
}