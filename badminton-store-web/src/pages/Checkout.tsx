import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../app/store";
import { clearCart } from "../feature/cartSlice";
import { axiosClient } from "../services/axios";

export default function Checkout() {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();

  const handleCheckout = async () => {
    if (items.length === 0) return alert("ไม่มีสินค้าในตะกร้า");

    try {
      await axiosClient.post("/orders", {
        items: items.map((i) => ({
          productId: i.product.id,
          quantity: i.quantity,
        })),
      });
      alert("🎉 ชำระเงินสำเร็จ!");
      dispatch(clearCart());
    } catch (err) {
      console.error(err);
      alert("เกิดข้อผิดพลาดในการชำระเงิน ❌");
    }
  };

  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg p-6 mt-8">
      <h2 className="text-2xl font-semibold mb-6 text-center text-blue-700">
        💳 ชำระเงิน
      </h2>

      {items.length === 0 ? (
        <p className="text-center text-gray-500">ไม่มีสินค้าในตะกร้า</p>
      ) : (
        <>
          <div className="space-y-4">
            {items.map((i) => (
              <div
                key={i.product.id}
                className="flex justify-between items-center bg-gray-50 p-3 rounded-xl"
              >
                <div>
                  <p className="font-medium">{i.product.name}</p>
                  <p className="text-sm text-gray-500">
                    {i.quantity} × {i.product.price.toLocaleString()} ฿
                  </p>
                </div>
                <span className="text-blue-600 font-semibold">
                  {(i.product.price * i.quantity).toLocaleString()} ฿
                </span>
              </div>
            ))}
          </div>

          <div className="border-t mt-6 pt-4 flex justify-between items-center text-lg font-semibold">
            <span>รวมทั้งหมด:</span>
            <span className="text-blue-700">{total.toLocaleString()} ฿</span>
          </div>

          <button
            onClick={handleCheckout}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-medium transition"
          >
            ยืนยันชำระเงิน
          </button>
        </>
      )}
    </div>
  );
}
