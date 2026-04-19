import { useSelector, useDispatch } from "react-redux";
import { type RootState } from "../app/store";
import { addToCart, decreaseQuantity, removeFromCart, clearCart } from "../feature/cartSlice";

export default function Cart() {
  const { items } = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch();
  const total = items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-6">ตะกร้าสินค้า</h2>

      {items.length === 0 ? (
        <p className="text-center text-gray-500">ไม่มีสินค้าในตะกร้า</p>
      ) : (
        <div className="space-y-4">
          {items.map((i) => (
            <div
              key={i.product.id}
              className="bg-white rounded-xl border border-gray-200 shadow-xl p-4 flex justify-between items-center"
            >
              <div className="flex gap-4 items-center">
                <img
                  src={i.product.image_url || "https://placehold.co/80"}
                  alt={i.product.name}
                  className="w-16 h-16 rounded-md object-cover"
                />
                <div>
                  <div className="font-medium text-lg">{i.product.name}</div>
                  <p>รายละเอียด: {i.product.description}</p>
                  <p className="text-sm text-gray-600">{i.product.price} ฿</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => dispatch(decreaseQuantity(i.product.id))}
                  className="px-3 py-1 border rounded-md hover:bg-gray-100 hover:text-gray-700 hover:cursor-pointer"
                >
                  −
                </button>
                <span className="min-w-[2rem] text-center">{i.quantity}</span>
                <button
                  onClick={() => dispatch(addToCart(i.product))}
                  className="px-3 py-1 border rounded-md hover:bg-gray-100 hover:text-gray-700 hover:cursor-pointer"
                >
                  +
                </button>
                <button
                  onClick={() => dispatch(removeFromCart(i.product.id))}
                  className="text-red-500 text-sm ml-4 hover:text-red-700 hover:cursor-pointer"
                >
                  ลบ
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
      {/* <div className="space-y-4">
        {items.map((i) => (
          <div
            key={i.product.id}
            className="bg-white rounded-xl border border-gray-200 shadow-xl p-4 flex justify-between items-center"
          >
            <div className="flex gap-4 items-center">
              <img
                src={i.product.image_url || "https://placehold.co/80"}
                alt={i.product.name}
                className="w-16 h-16 rounded-md object-cover"
              />
              <div>
                <div className="font-medium text-lg">{i.product.name}</div>
                <p>รายละเอียด: {i.product.description}</p>
                <p className="text-sm text-gray-600">{i.product.price} ฿</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => dispatch(decreaseQuantity(i.product.id))}
                className="px-3 py-1 border rounded-md hover:bg-gray-100 hover:text-gray-700 hover:cursor-pointer"
              >
                −
              </button>
              <span className="min-w-[2rem] text-center">{i.quantity}</span>
              <button
                onClick={() => dispatch(addToCart(i.product))}
                className="px-3 py-1 border rounded-md hover:bg-gray-100 hover:text-gray-700 hover:cursor-pointer"
              >
                +
              </button>
              <button
                onClick={() => dispatch(removeFromCart(i.product.id))}
                className="text-red-500 text-sm ml-4 hover:text-red-700 hover:cursor-pointer"
              >
                ลบ
              </button>
            </div>
          </div>
        ))}
      </div> */}

      <div className="mt-6 flex justify-between items-center">
        <h3 className="text-xl font-semibold">รวมทั้งหมด: {total} ฿</h3>
        {items.length !== 0 && (
          <button
            onClick={() => dispatch(clearCart())}
            className="text-sm text-gray-500 hover:text-red-500 hover:cursor-pointer"
          >
            ล้างตะกร้า
          </button>
        )}
      </div>

    </div>
  );
}
