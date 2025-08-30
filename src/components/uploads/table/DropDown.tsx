"use client";

import * as React from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown } from "lucide-react";

export function DropDown({ stage }: { stage: string }) {
  const [position, setPosition] = React.useState(stage);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          className=" text-[#455468] font-medium text-sm min-w-[141px] flex justify-between cursor-pointer"
        >
          {position}
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 text-[#455468]">
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="Full">Full</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="Onboarding">
            Onboarding
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="Franchisee">
            Franchisee
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="Prospect">
            Prospect
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
