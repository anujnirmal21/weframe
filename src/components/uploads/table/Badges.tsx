import { BadgeType } from "@/types/types";

export const Badge: Record<BadgeType, React.ReactNode> = {
  legal: (
    <span className=" px-2 py-1 bg-[#EFF8FF] text-[#175CD3] text-xs font-medium rounded-2xl text-center border-[1px] border-[#B2DDFF] ">
      Legal
    </span>
  ),
  vendor: (
    <span className=" px-2 py-1 bg-[#ECFDF3] text-[#067647] text-xs font-medium rounded-2xl text-center border-[1px] border-[#ABEFC6] ">
      Vendors & Assets
    </span>
  ),
  financial: (
    <span className=" px-2 py-1 bg-[#FDF2FA] text-[#C11574] text-xs font-medium rounded-2xl text-center border-[1px] border-[#FCCEEE] ">
      Financial
    </span>
  ),
  technology: (
    <span className=" px-2 py-1 bg-[#FEF6EE] text-[#B93815] text-xs font-medium rounded-2xl text-center border-[1px] border-[#F9DBAF] ">
      Technology
    </span>
  ),
};
