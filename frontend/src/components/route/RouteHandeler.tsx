import Home from "@/pages/Home";
import { Route, Routes } from "react-router-dom";
import BaseLayout from "../layout/BaseLayout";
import CheckoutSuccess from "../stripe/CheckoutSuccess";
import Login from "@/pages/Login";
import ReadBook from "@/pages/Read";
import BookDetail from "@/pages/BookDetail";

export default function RouteHandeler() {
  return (
    <Routes>
      <Route element={<BaseLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/success" element={<CheckoutSuccess />} />
        <Route path="/book/:id" element={<BookDetail />} />
        <Route path="/read/:id" element={<ReadBook />} />
        <Route path="/login" element={<Login />} />
        {/* <Route path="/admin" element={<AdminDashboard />} />
        <Route path="*" element={<NotFound />} /> */}
      </Route>
    </Routes>
  );
}
