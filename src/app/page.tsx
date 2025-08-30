import DashboardContainer from "@/components/dashboard/DashboardContainer";
import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";
import UploadsContainer from "@/components/uploads/UploadsContainer";

export default function Home() {
  return (
    <div className=" flex">
      <SideBar />
      <div className="w-full px-8">
        <NavBar />
        <DashboardContainer />
        <UploadsContainer />
      </div>
    </div>
  );
}
