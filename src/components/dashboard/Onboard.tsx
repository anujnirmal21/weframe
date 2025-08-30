import React from "react";
import { Card } from "../ui/card";
import CardHeader from "./CardHeader";
import Image from "next/image";
import TrendBtn from "../common/TrendBtn";

type Props = {};

function Onboard({}: Props) {
  return (
    <Card className="col-span-3 row-span-3 col-start-3 py-6">
      <CardHeader title="Total Franchisees Onboard" />
      <div className=" flex px-6 justify-between -mt-1.5">
        <div className=" flex items-center gap-4">
          <span className=" text-3xl font-semibold">14</span>
          <TrendBtn value={7.4} />
        </div>
        <UserAvatars />
      </div>
      <Shades />
      <ShadeMap />
    </Card>
  );
}

export default Onboard;

const UserAvatars = () => (
  <div className="flex">
    {Array(6)
      .fill(0)
      .map((_, id) => (
        <div
          key={id}
          className="-ml-2 w-6 h-6 rounded-full border-2 border-white flex items-center justify-center overflow-hidden"
        >
          <Image
            src={`/assets/fr-${id + 1}.png`}
            alt="user-avatar"
            width={24}
            height={24}
            quality={100}
            className="object-contain"
          />
        </div>
      ))}
  </div>
);

const Shades = () => (
  <div className=" px-6 flex gap-2">
    <div className=" h-3 w-[40%] rounded-xl bg-[#1F7EAA]"></div>
    <div className=" h-3 w-[30%] rounded-xl bg-[#2FBDFF]"></div>
    <div className=" h-3 w-[60%] rounded-xl bg-[#97DEFF]"></div>
  </div>
);

const ShadeMap = () => {
  const stages = [
    {
      color: "#1F7EAA",
      label: "Stage 1 (Initial Inquiry)",
      count: "02",
    },
    {
      color: "#2FBDFF",
      label: "Stage 2 (Document Submission)",
      count: "07",
    },
    {
      color: "#97DEFF",
      label: "Stage 3 (Training)",
      count: "05",
    },
  ];

  return (
    <div className="px-6 flex flex-col gap-3">
      {stages.map((stage, i) => (
        <div key={i} className="flex justify-between">
          <div className="flex gap-3 items-center">
            <div
              className="h-[10px] w-[10px] rounded-[4px]"
              style={{ backgroundColor: stage.color }}
            />
            <span className="text-[#475467] text-sm font-medium">
              {stage.label}
            </span>
          </div>
          <span className="text-lg font-semibold">{stage.count}</span>
        </div>
      ))}
    </div>
  );
};
