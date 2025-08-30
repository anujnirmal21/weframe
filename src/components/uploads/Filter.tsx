import React from "react";
import { Button } from "../ui/button";
import { ListFilter } from "lucide-react";

function Filter() {
  return (
    <Button
      variant="outline"
      className=" text-[#344054] font-semibold text-sm min-w-[99px] h-10 flex  gap-1 cursor-pointer"
      aria-label="filter"
    >
      <ListFilter />
      Filters
    </Button>
  );
}

export default Filter;
