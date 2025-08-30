import React from "react";
import { Card } from "../ui/card";
import CardHeader from "./CardHeader";
import Image from "next/image";

const users: string[] = ["Wade Warren", "Ava Wright", "Cody Fisher"];

function Leads() {
  return (
    <Card className="col-span-3 row-span-3 col-start-6 row-start-4">
      <CardHeader title="Prospect Leads" />
      <div className=" mt-2 px-6 ">
        {users.map((user, idx) => (
          <LeadCard srcIdx={idx} name={user} key={user} />
        ))}
      </div>
    </Card>
  );
}

export default Leads;

const LeadCard = ({ srcIdx, name }: { srcIdx: number; name: string }) => (
  <div className=" flex justify-between items-center p-2 mb-3 rounded-[8px] bg-[#F6F7FB]">
    <div className=" flex gap-2 items-center">
      <Image
        src={`/assets/lead-user-${srcIdx + 1}.png`}
        alt="user-avatar"
        width={36}
        height={36}
        quality={100}
      />
      <h2 className=" text-sm">{name}</h2>
    </div>
    <div className=" text-sm">
      <span className=" text-[#1C222BB2]">Stage:</span>
      <span> Initial Inquiry</span>
    </div>
  </div>
);
