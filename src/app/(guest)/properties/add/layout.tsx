import AddPropertiesLayout from "@/modules/properties/components/organism/AddPropertiesLayout";

export default function layout({ children }: { children: React.ReactNode }) {
    return (
        <AddPropertiesLayout>
            {children}
        </AddPropertiesLayout>
    )
}
