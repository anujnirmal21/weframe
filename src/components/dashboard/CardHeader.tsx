import React from "react";
import { CardTitle, CardHeader as Header } from "../ui/card";

function CardHeader({ title }: { title: string }) {
  return (
    <Header className=" flex justify-start pb-0">
      <CardTitle className=" text-center text-base font-semibold">
        {title}
      </CardTitle>
    </Header>
  );
}

export default CardHeader;
