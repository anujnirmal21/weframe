"use client";
import useUploadStore from "@/store/UploadStore";
import { Search } from "lucide-react";
import React from "react";

function SearchBar() {
  const { searchTerm, setSearchTerm } = useUploadStore();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className=" relative flex items-center">
      <Search className=" absolute text-[#667085] left-2" size={18} />
      <input
        type="text"
        name="file-search"
        placeholder="Search here.."
        value={searchTerm}
        className=" w-[320px] h-[44px] border-[1px] rounded-[8px] border-[#D0D5DD] pl-8"
        onChange={handleChange}
      />
    </div>
  );
}

export default SearchBar;
