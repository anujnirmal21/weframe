import { Ellipsis } from "lucide-react";
import React from "react";

function Header() {
  return (
    <div className=" flex justify-between items-center pb-5 px-6 border-b-2 border-b-[#E9EFF6]">
      <div>
        <h1 className=" text-lg font-semibold">My Uploads</h1>
        <p className=" text-sm text-[#475467] font-normal">
          Documents that are uploaded by you.
        </p>
      </div>
      <Ellipsis
        className=" rotate-90 text-[#98A2B3] font-semibold cursor-pointer"
        size={22}
      />
    </div>
  );
}

export default Header;
