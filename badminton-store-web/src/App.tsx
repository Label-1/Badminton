import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import Home from "./pages/Home";
import Create from "./pages/Create";
import Checkout from "./pages/Checkout";
import History from "./pages/History";
import Cart from "./component/Cart";
import Admin from "./pages/Admin";

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false); // แสดงแอนิเมชันเปิด/ปิด

  const openCart = () => {
    setIsCartOpen(true);
    // ให้รอ React render ก่อน แล้วค่อยเริ่มแอนิเมชันเข้า
    setTimeout(() => setIsVisible(true), 20);
  };

  const closeCart = () => {
    // เริ่มแอนิเมชันออก
    setIsVisible(false);
    // รอแอนิเมชันจบก่อนค่อย unmount
    setTimeout(() => setIsCartOpen(false), 300);
  };

  // ป้องกัน scroll body ตอน modal เปิด
  useEffect(() => {
    document.body.style.overflow = isCartOpen ? "hidden" : "auto";
  }, [isCartOpen]);

  return (
    <Router>
      {/* ✅ Navbar */}
      <header className="sticky top-0 bg-white border-b border-gray-200 shadow-sm z-20">
        <nav className="max-w-7xl mx-auto px-6 py-3 flex justify-between items-center">
          <h1 className="font-semibold text-blue-600 text-lg">🏸 Badminton Store</h1>

          <div className="flex gap-4">
            {[
              { to: "/", label: "Home" },
              { to: "/admin", label: "Admin" },
              { to: "/checkout", label: "ชำระเงิน" },
              { to: "/history", label: "ประวัติ" },
            ].map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `px-3 py-1 rounded-md text-md transition duration-300 font-medium ${isActive
                    ? "bg-blue-100 text-blue-700"
                    : "text-gray-600 hover:text-blue-600"
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}

            {/* 🛒 ปุ่มตะกร้า */}
            <button
              onClick={openCart}
              className="px-3 py-1 rounded-md text-sm font-medium text-gray-600 hover:text-blue-600 cursor-pointer transition duration-300"
            >
              🛒 ตะกร้า
            </button>
          </div>
        </nav>
      </header>

      {/* ✅ Body */}
      <main className="max-h-screen">
        <Routes>
          <Route path="/" element={<div className="m-8"><Home /></div>} />
          <Route path="/admin" element={<div className="m-8"><Admin /></div>} />
          <Route path="/create" element={<div className="m-3"><Create /></div>} />
          <Route path="/edit/:id" element={<div className="m-3"><Create /></div>} />
          <Route path="/checkout" element={<div className="m-8"><Checkout /></div>} />
          <Route path="/history" element={<div className="m-8"><History /></div>} />
        </Routes>
      </main>

      {/* ✅ Modal (with open+close animation) */}
      {isCartOpen && (
        <div
          className={`fixed inset-0 flex items-center justify-center z-50 transition-all duration-300 ${isVisible ? "bg-black/40 opacity-100" : "bg-black/0 opacity-0"
            }`}
          onClick={closeCart}
        >
          <div
            className={`bg-white w-full max-w-3xl mx-4 rounded-2xl shadow-xl relative p-6 max-h-[90vh] overflow-y-auto transform transition-all duration-300 ${isVisible
                ? "scale-100 opacity-100 translate-y-0"
                : "scale-95 opacity-0 translate-y-3"
              }`}
            onClick={(e) => e.stopPropagation()}
          >
            {/* ปุ่มปิด */}
            <button
              onClick={closeCart}
              className="absolute top-3 right-4 text-gray-500 hover:text-red-500 text-xl"
            >
              ✕
            </button>

            <Cart />
          </div>
        </div>
      )}
    </Router>
  );
}

export default App;
