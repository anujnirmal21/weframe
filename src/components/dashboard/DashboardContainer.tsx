import React from "react";
import Progress from "./Progress";
import Onboard from "./Onboard";
import WellBeing from "./WellBeing";
import Feedback from "./Feedback";
import Leads from "./Leads";

function DashboardContainer() {
  return (
    <div className="grid grid-cols-8 grid-rows-6 gap-5 max-h-[586px] mt-6">
      <Progress />
      <Onboard />
      <WellBeing />
      <Feedback />
      <Leads />
    </div>
  );
}

export default DashboardContainer;
