import "./App.css";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Components/Home/Home";
import Navbar from "./Components/Navbar";
import AdminLogin from "./Components/Admin/AdminLogin";
import AddProduct from "./Components/Admin/AddProduct";
import ManageProducts from "./Components/Admin/ManageProducts";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/admin/login" element={<AdminLogin />} />
        <Route path="/admin/add" element={<AddProduct />} />
        <Route path="/admin/manage" element={<ManageProducts />} />
      </Routes>
    </Router>
  );
}

export default App;
