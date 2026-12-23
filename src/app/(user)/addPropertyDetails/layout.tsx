import { PropertyDetailsProvider } from "@/modules/user/types/AddPropertyDetailsContext";

export default function AddPropertyDetailsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PropertyDetailsProvider>
      {children}
    </PropertyDetailsProvider>
  );
}