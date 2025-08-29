import NavBar from "@/components/NavBar";
import SideBar from "@/components/SideBar";

export default function Home() {
  return (
    <div className=" flex">
      <SideBar />
      <div className="w-full px-8">
        <NavBar />
      </div>
    </div>
  );
}
