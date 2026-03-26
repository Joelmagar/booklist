import { Outlet } from "react-router-dom";
import { Header } from "../ui/Header";

export default function BaseLayout() {
  return (
    <div className="w-screen overflow-x-hidden">
      <Header />
      <Outlet />
    </div>
  );
}
