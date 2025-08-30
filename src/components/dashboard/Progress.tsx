import React from "react";
import { ChartRadialText } from "../ui/radial-chart";
import { Card } from "../ui/card";
import { Check } from "lucide-react";

type Props = {};

const cmp_list: string[] = [
  "Profile Setup",
  "Initial Training",
  "Legal Documents",
];
const rem_list: string[] = ["Financial Integration", "Final Review"];

function Progress({}: Props) {
  return (
    <Card className="col-span-2 row-span-6 py-6 gap-6 justify-between  ">
      <ChartRadialText />
      <div className="mx-6 bg-[#E9EFF6] h-[1px]"></div>
      <div className=" mx-6 flex flex-col gap-4 rounded-[8px] bg-[#F6F7FB]  max-h-[162px] p-3">
        <span className=" font-semibold text-sm ">Steps Completed</span>
        <div className=" flex flex-col gap-2  ">
          {cmp_list.map((item) => (
            <CompletedList key={item} item={item} />
          ))}
        </div>
      </div>

      <div className=" mx-6 flex flex-col gap-4 rounded-[8px] bg-[#F6F7FB]  max-h-[128px] p-3  ">
        <span className=" font-semibold text-sm">Steps Remaining</span>
        <div className=" flex flex-col gap-2">
          {rem_list.map((item) => (
            <RemainingList key={item} item={item} />
          ))}
        </div>
      </div>
    </Card>
  );
}

export default Progress;

const CompletedList = ({ item }: { item: string }) => (
  <ul className=" flex gap-2 items-center justify-between">
    <div className=" flex gap-2 items-center">
      <div className=" h-2.5 w-2.5 bg-[#D9D9D9] rounded-full"></div>
      <span className=" text-sm text-[#455468]">{item}</span>
    </div>
    <div className=" h-4 w-4 bg-[#0A9952] rounded-full flex items-center justify-center">
      <Check className=" text-white" size={13} />
    </div>
  </ul>
);
const RemainingList = ({ item }: { item: string }) => (
  <ul className=" flex gap-2 items-center justify-between ">
    <div className=" flex gap-2 items-center">
      <div className=" h-2.5 w-2.5 bg-[#D9D9D9] rounded-full"></div>
      <span className=" text-sm text-[#455468]">{item}</span>
    </div>
    <div className=" h-4 w-4 bg-[#0A995240] rounded-full flex items-center justify-center">
      <Check className=" text-white" size={13} />
    </div>
  </ul>
);
