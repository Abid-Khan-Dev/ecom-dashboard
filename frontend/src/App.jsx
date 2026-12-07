import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Products from "./pages/Products";
import Categories from "./pages/Categories";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ProtectedRoutes from "./components/ProtectedRoutes";
import PublicRoutes from "./components/PublicRoutes";
import Users from "./pages/Users";

function App() {

  return (

    <Routes>

      <Route element={<PublicRoutes />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>
      <Route element={<Layout />}>
        <Route element={<ProtectedRoutes />}>

          <Route path="/" element={<Navigate to="/products" />} />

          <Route path="/products" element={<Products />} />
          <Route path="/users" element={<Users />} />

          <Route path="/categories" element={<Categories />} />
        </Route>
      </Route>

    </Routes>
  );
}

export default App;
