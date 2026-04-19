import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import type { AppDispatch, RootState } from "../app/store";
import { fetchProducts, deleteProduct } from "../services/productApi";

export default function Admin() {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { products, loading, error } = useSelector((state: RootState) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleEdit = (productId: number) => {
    // 👉 ไปหน้า /create พร้อม id สินค้า (จะให้หน้า Create โหลดข้อมูลเก่ามา)
    navigate(`/edit/${productId}`);
  };

  const handleDelete = async (id: number) => {
    if (confirm("คุณต้องการลบสินค้านี้หรือไม่?")) {
      await dispatch(deleteProduct(id));
      alert("ลบสินค้าเรียบร้อย ✅");
      dispatch(fetchProducts());
    }
  };

  if (loading) return <p>กำลังโหลดสินค้า...</p>;
  if (error) return <p className="text-red-500">{error}</p>;

  return (
    <div className=" mx-auto bg-white p-6 rounded-2xl shadow-md">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-semibold">📦 จัดการสินค้า (Admin)</h2>
        <button
          onClick={() => navigate("/create")}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          + เพิ่มสินค้าใหม่
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="p-3">Image</th>
              <th className="p-3 w-50 text-center">Product Name</th>
              <th className="p-3 text-center">Description</th>
              <th className="p-3 text-center">Brand</th>
              <th className="p-3 text-center">Type</th>
              <th className="p-3 text-center w-23">Price (฿)</th>
              <th className="p-3 text-center">Stocks</th>
              <th className="p-3 text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b hover:bg-gray-50">
                <td className="p-3">
                  <img
                    src={p.image_url || "https://placehold.co/60"}
                    alt={p.name}
                    className="w-14 h-14 object-contain rounded-md p-1"
                  />
                </td>
                <td className="p-3 font-medium w-fit text-center px-4">{p.name}</td>
                <td className="p-3 line-clamp-3 h-21 text-ellipsis overflow-hidden w-full place-self-center">{p.description || "-"}</td>
                <td className="p-3 text-center">{p.brand?.name || "-"}</td>
                <td className="p-3 text-center">{p.type?.name || "-"}</td>
                <td className="p-3 text-center">{Number(p.price).toLocaleString()}</td>
                <td className="p-3 text-center">{p.stock}</td>
                <td className="p-3 text-center space-x-2 w-50">
                  <button
                    onClick={() => handleEdit(p.id)}
                    className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                  >
                    แก้ไข
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                  >
                    ลบ
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {products.length === 0 && (
        <p className="text-center text-gray-500 mt-6">ไม่มีสินค้าในระบบ</p>
      )}
    </div>
  );
}
