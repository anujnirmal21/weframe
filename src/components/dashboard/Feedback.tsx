import React from "react";
import { Card } from "../ui/card";
import CardHeader from "./CardHeader";
import Image from "next/image";

function Feedback() {
  return (
    <Card className="col-span-3 row-span-3 col-start-6 row-start-1 ">
      <CardHeader title="Key Insights & Feedback" />
      <div className=" flex mx-6 justify-between -mt-1.5  border-b-2 border-b-[#E9EFF6] pb-4 ">
        <div className=" flex flex-col gap-1">
          <h1 className=" text-3xl font-semibold">10%</h1>
          <p className=" text-[#475467] text-sm font-medium">Sales Growth </p>
        </div>
        <div className=" flex flex-col gap-2 justify-center items-center">
          <Image
            src="/assets/badge.png"
            alt="user-avatar"
            width={36}
            height={36}
            quality={100}
          />
          <div className=" px-2 py-1 bg-[#D5F2FF80] text-[#279DD4] text-xs rounded-2xl text-center border-[1px] border-[#BAE9FF] ">
            Top Performer
          </div>
        </div>
      </div>

      <div className=" mx-6 p-2 mt-1 rounded-[8px] bg-[#F6F7FB]">
        <h2 className=" mb-1.5">Feedback</h2>
        <div className=" flex gap-2 items-start">
          <div className=" min-h-2.5 min-w-2.5 bg-[#D9D9D9] rounded-full mt-1.5"></div>
          <p className=" text-[#455468] text-sm">
            Franchisees are requesting more detailed training materials.
          </p>
        </div>
      </div>
    </Card>
  );
}

export default Feedback;
