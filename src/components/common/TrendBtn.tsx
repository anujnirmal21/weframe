import { TrendingUp } from "lucide-react";
import React from "react";

function TrendBtn({ value }: { value: number }) {
  return (
    <div className=" flex text-[#067647] h-6 w-[66px] justify-center items-center rounded-xl border-[1.5px] border-[#079455] gap-1 ">
      <TrendingUp size={12} />
      <span className=" text-sm">{value}%</span>
    </div>
  );
}

export default TrendBtn;
