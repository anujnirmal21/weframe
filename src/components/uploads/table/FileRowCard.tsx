"use client";

import React, { useState } from "react";
import { TableRow, TableCell } from "../../ui/table";
import { Badge } from "./Badges";
import { FileInfo } from "./FileInfo";
import { Switch } from "@/components/ui/switch";
import { DropDown } from "./DropDown";
import { FileItem } from "@/lib/constants";

function FileRowCard({ file }: { file: FileItem }) {
  const [aiChecked, setAiChecked] = useState<boolean>(file.Ai);
  const [dashincChecked, setDashincChecked] = useState<boolean>(file.dashinc);
  const [isDelete, setIsDelete] = useState<boolean>(false);

  const handleDelete = () => setIsDelete(!isDelete);
  if (isDelete) return null;

  return (
    <TableRow>
      <FileInfo title={file.title} type={file.type} size={file.size} />
      <TableCell>{Badge[file.doctype]}</TableCell>
      <TableCell>
        <Switch
          checked={aiChecked}
          onCheckedChange={setAiChecked}
          aria-label="Enable file increment"
        />
      </TableCell>
      <TableCell>
        <Switch
          checked={dashincChecked}
          onCheckedChange={setDashincChecked}
          aria-label="Enable file increment"
        />
      </TableCell>
      <TableCell>
        <DropDown stage={file.stage} />
      </TableCell>
      <TableCell className=" flex justify-center items-center gap-3 font-semibold">
        <button
          className=" text-sm text-[#475467] cursor-pointer"
          onClick={handleDelete}
        >
          Delete
        </button>
        <button className=" text-[#279DD4] cursor-pointer">Edit</button>
      </TableCell>
    </TableRow>
  );
}

export default FileRowCard;
