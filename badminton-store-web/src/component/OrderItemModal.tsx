import { motion, AnimatePresence } from "framer-motion";

interface OrderItem {
  id: number;
  quantity: number;
  unitPrice: number;
  product: {
    id: number;
    name: string;
    image_url: string;
    price: number;
  };
}

interface OrderItemModalProps {
  open: boolean;
  onClose: () => void;
  orderId: number;
  items: OrderItem[];
  total: number;
  createdAt: string;
}

export default function OrderItemModal({
  open,
  onClose,
  orderId,
  items,
  total,
  createdAt,
}: OrderItemModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Modal container */}
          <motion.div
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 relative"
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
            >
              ✖
            </button>

            <h2 className="text-xl font-semibold mb-4">
              🧾 รายละเอียดคำสั่งซื้อ #{orderId}
            </h2>
            <p className="text-sm text-gray-500 mb-4">
              วันที่สั่งซื้อ: {new Date(createdAt).toLocaleString()}
            </p>

            <div className="space-y-3 max-h-80 overflow-y-auto pr-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between bg-gray-50 rounded-lg p-3"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={item.product.image_url || "https://placehold.co/60"}
                      alt={item.product.name}
                      className="w-12 h-12 rounded-md object-cover"
                    />
                    <div>
                      <p className="font-medium">{item.product.name}</p>
                      <p className="text-sm text-gray-600">
                        ฿{item.unitPrice.toLocaleString()} × {item.quantity}
                      </p>
                    </div>
                  </div>
                  <p className="font-semibold text-blue-600">
                    ฿{(item.unitPrice * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>

            <div className="border-t mt-4 pt-4 flex justify-between text-lg font-semibold">
              <span>ยอดรวมทั้งหมด:</span>
              <span className="text-blue-700">
                ฿{Number(total).toLocaleString()}
              </span>
            </div>

            <div className="mt-5 flex justify-end">
              <button
                onClick={onClose}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                ปิด
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
