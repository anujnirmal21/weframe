import React from "react";
import { Card } from "../ui/card";
import Header from "./Header";
import SearchBar from "./SearchBar";
import Filter from "./Filter";
import TableContainer from "./table/TableContainer";

function UploadsContainer() {
  return (
    <Card className=" mt-4  max-h-[709px]">
      <Header />
      <div className=" flex justify-between px-6">
        <SearchBar />
        <Filter />
      </div>
      <TableContainer />
    </Card>
  );
}

export default UploadsContainer;
