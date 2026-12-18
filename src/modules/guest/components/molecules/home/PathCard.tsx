import Image from "next/image";
import { PathCardTypes } from "@/modules/guest/types/pathCardTypes";

export default function PathCard({ cardData }: PathCardTypes) {
  const { icon, title, description } = cardData;

  return (
    <>
      <div className="ds-bg-secondary ds-border w-full rounded-2xl border p-6 md:w-[47%] lg:w-[30%]">
        <Image src={icon} className="" alt="" />
        <h4 className="ds-text-panel my-1.5 text-2xl font-bold">{title}</h4>
        <p className="ds-text-panel text-[16px]">{description}</p>
      </div>
    </>
  );
}
