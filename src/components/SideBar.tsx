"use client";

import { sideBarOptions } from "@/lib/constants";
import { dmSans } from "@/lib/fonts";
import { cn } from "@/lib/utils";
import useSideBarStore from "@/store/SideBarStore";
import { SideBarOption } from "@/types/types";
import Image from "next/image";
import React from "react";

const SideBar = () => {
  const { currOption, setOption } = useSideBarStore();

  const handleClick = (option: SideBarOption) => {
    setOption(option);
  };

  return (
    <div className=" min-w-[248px] px-4 bg-[#11455D] h-[1422px] py-4 relative ">
      <Image
        src="/logo.png"
        alt="logo-image"
        width={146}
        height={72}
        quality={100}
        className="ml-2"
      />
      <div className=" mt-5 flex flex-col gap-3">
        {sideBarOptions.map((option) => (
          <div
            key={option}
            className={cn(
              dmSans.className,
              " w-full text-base  px-4 py-2 rounded-[6px] text-[#FFFFFF99] cursor-pointer font-normal flex gap-4 ",
              currOption === option &&
                "bg-[#FFFFFF1A] text-[#5DD2DD] font-medium"
            )}
            onClick={() => handleClick(option)}
          >
            {option}{" "}
            {option === "Pending Questions" && (
              <div className=" h-[22px] w-6 bg-[#F9FAFB] rounded-full text-xs font-medium text-[#344054] flex justify-center items-center">
                3
              </div>
            )}
          </div>
        ))}
      </div>
      <div className=" text-base text-[#FFFFFF80] font-normal absolute bottom-8 left-5 cursor-pointer">
        Logout
      </div>
    </div>
  );
};

export default SideBar;
