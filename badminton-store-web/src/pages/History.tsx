import { useEffect, useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../app/store';
import { fetchOrders } from '../services/orderApi';
import OrderItemModal from '../component/OrderItemModal';

type Status = 'PAID' | 'PENDING' | 'CANCELLED' | 'REFUNDED' | string;

export default function History() {
  const dispatch = useDispatch<AppDispatch>();
  const { items: orders, loading, error } = useSelector(
    (state: RootState) => state.orders
  );

  const [q, setQ] = useState('');
  const [status, setStatus] = useState<Status | 'ALL'>('ALL');
  const [selectedOrder, setSelectedOrder] = useState<any | null>(null);

  useEffect(() => {
    dispatch(fetchOrders());
  }, [dispatch]);

  const filtered = useMemo(() => {
    if (!orders) return [];
    return orders.filter((o) => {
      const matchesText =
        q.trim().length === 0 ||
        String(o.id).includes(q) ||
        o.orderItems.some((p) => String(p.product.name).includes(q));
      const matchesStatus = status === 'ALL' || o.status === status;
      return matchesText && matchesStatus;
    });
  }, [orders, q, status]);

  if (loading) return <p>กำลังโหลดประวัติการสั่งซื้อ...</p>;
  if (error)
    return (
      <div>
        <p>ดึงข้อมูลไม่สำเร็จ 😵 {error}</p>
        <button onClick={() => dispatch(fetchOrders())}>ลองใหม่</button>
      </div>
    );

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">📜 ประวัติการสั่งซื้อ</h2>

      {/* ฟิลเตอร์ */}
      <div className="flex gap-2 mb-4">
        <input
          placeholder="ค้นหาออเดอร์..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="border rounded-lg px-3 py-2 w-60"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as any)}
          className="border rounded-lg px-3 py-2"
        >
          <option value="ALL">ทุกสถานะ</option>
          <option value="PAID">PAID</option>
          <option value="PENDING">PENDING</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>

      {/* ตาราง */}
      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="p-3 text-left">เลขออเดอร์</th>
              <th className="p-3 text-left">วันที่</th>
              <th className="p-3 text-left">ยอดรวม</th>
              <th className="p-3 text-left">การจัดการ</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((o) => (
              <tr key={o.id} className="border-b hover:bg-gray-50">
                <td className="p-3">#{o.id}</td>
                <td className="p-3">
                  {o.createdAt ? new Date(o.createdAt).toLocaleString() : '-'}
                </td>
                <td className="p-3">{Number(o.totalPrice).toLocaleString()} ฿</td>
                <td className="p-3">
                  <button
                    onClick={() => setSelectedOrder(o)}
                    className="text-blue-600 hover:underline"
                  >
                    ดูรายละเอียด
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {selectedOrder && (
        <OrderItemModal
          open={!!selectedOrder}
          onClose={() => setSelectedOrder(null)}
          orderId={selectedOrder.id}
          items={selectedOrder.orderItems}
          total={selectedOrder.totalPrice}
          createdAt={selectedOrder.createdAt}
        />
      )}
    </div>
  );
}
