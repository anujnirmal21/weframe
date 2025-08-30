import React from "react";
import { Card } from "../ui/card";
import CardHeader from "./CardHeader";
import { TrendingUp } from "lucide-react";
import Image from "next/image";
import TrendBtn from "../common/TrendBtn";

function WellBeing() {
  return (
    <Card className="col-span-3 row-span-3 col-start-3 row-start-4 ">
      <CardHeader title="Financial Wellbeing" />
      <div className=" flex mx-6 justify-between -mt-1.5 border-b-2 border-b-[#E9EFF6] pb-4 ">
        <div className=" flex flex-col gap-1">
          <h1 className=" text-3xl font-semibold">20</h1>
          <p className=" text-[#475467] text-sm font-medium">
            Total Franchisees
          </p>
        </div>
        <TrendBtn value={2.1} />
      </div>

      <div>
        <div className=" mx-6 flex h-full justify-between gap-4 items-center">
          <ValueCard text="Target" val={500000} />
          <ValueCard text="Current" val={450000} />
        </div>
      </div>
    </Card>
  );
}

export default WellBeing;

const ValueCard = ({ text, val }: { text: string; val: number }) => (
  <div className=" flex flex-col items-center gap-2 px-6 py-6 rounded-[8px] bg-[#F6F7FB]">
    <span className="text-[#475467] text-sm font-semibold">{text}</span>
    <span className=" text-xl text-[#1C222B] font-semibold">
      ${new Intl.NumberFormat("en-US").format(val)}
    </span>
  </div>
);
