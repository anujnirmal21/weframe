import Image from "next/image";
import React from "react";

type Props = {};

const NavBar = (props: Props) => {
  return (
    <div className=" w-full h-[80px] flex justify-end items-center">
      <div className=" flex items-center gap-4">
        <Image
          src="/icons/Gear.png"
          alt="settings"
          height={20}
          width={20}
          quality={100}
        />
        <Image
          src="/assets/Avatar.png"
          alt="user-avatar"
          width={40}
          height={40}
          quality={100}
        />
      </div>
    </div>
  );
};

export default NavBar;
