"use client";

import React from "react";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "../../ui/table";
import { Checkbox } from "../../ui/checkbox";
import FileRowCard from "./FileRowCard";
import { files } from "@/lib/constants";
import useUploadStore from "@/store/UploadStore";

function TableContainer() {
  const { searchTerm } = useUploadStore();
  const filteredFiles = files.filter((file) =>
    file.title.toLowerCase().startsWith(searchTerm.toLowerCase())
  );

  return (
    <Table className=" max-h-[548px] overflow-y-scroll">
      <TableHeader>
        <TableRow className="bg-[#F9FAFB] text-xs ">
          <TableHead className="w-[33.4%]">
            <Checkbox className="mr-2" aria-label="all file check-box" />
            Document Name
          </TableHead>
          <TableHead className="w-[12.9%] ">Document Type</TableHead>
          <TableHead className="w-[11.6%]">AI App Inclusion</TableHead>
          <TableHead className="w-[13.7%]">Dashboard Inclusion</TableHead>
          <TableHead className="w-[16.8%]">Stage Access</TableHead>
          <TableHead className="w-[11.6%]"></TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {filteredFiles.map((file, idx) => (
          <FileRowCard key={file.id + idx} file={file} />
        ))}
      </TableBody>
    </Table>
  );
}

export default TableContainer;
