import { useEffect, useState, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { type AppDispatch, type RootState } from '../app/store';
import { fetchProducts } from '../services/productApi';
import { addToCart } from '../feature/cartSlice';
import image_not_found from '../asset/image/image_not_found.jpg';

export default function Home() {
  const dispatch = useDispatch<AppDispatch>();
  const { products, loading, error } = useSelector(
    (state: RootState) => state.products
  );

  // ✅ state สำหรับค้นหาและกรอง
  const [search, setSearch] = useState('');
  const [brandFilter, setBrandFilter] = useState('ทุกแบรนด์');
  const [typeFilter, setTypeFilter] = useState('ทุกประเภท');

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // ✅ ฟังก์ชันกรองสินค้า
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const text = search.trim().toLowerCase();

      // ✅ ตรวจสอบว่าตรงกับ search คำใดคำหนึ่ง
      const matchesSearch =
        text === '' ||
        p.name.toLowerCase().includes(text) ||
        (p.brand?.name?.toLowerCase().includes(text) ?? false) ||
        (p.type?.name?.toLowerCase().includes(text) ?? false);

      // ✅ ตรวจสอบการกรอง brand/type ที่เลือก
      const matchesBrand =
        brandFilter === 'ทุกแบรนด์' || p.brand?.name === brandFilter;
      const matchesType =
        typeFilter === 'ทุกประเภท' || p.type?.name === typeFilter;

      return matchesSearch && matchesBrand && matchesType;
    });
  }, [products, search, brandFilter, typeFilter]);

  if (loading)
    return (
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="bg-white rounded-xl shadow p-4 animate-pulse space-y-3">
            <div className="bg-gray-200 h-48 rounded-md" />
            <div className="bg-gray-200 h-5 w-3/4 rounded" />
            <div className="bg-gray-200 h-5 w-1/2 rounded" />
            <div className="bg-gray-200 h-8 w-full rounded" />
          </div>
        ))}
      </div>
    );

  if (error) return <p className="text-red-500 text-center py-6">{error}</p>;

  return (
    <div className="max-w-7xl mx-auto">
      {/* Hero */}
      <header className="text-center mb-10">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-indigo-500 text-transparent bg-clip-text">
          🏸 Badminton Store
        </h1>
        <p className="text-gray-500 mt-2">สินค้าคุณภาพ ราคายุติธรรม พร้อมส่งทุกชิ้น</p>
      </header>

      {/* ✅ ค้นหา + กรอง */}
      <div className="flex flex-wrap justify-between gap-3 mb-6 items-center">
        <input
          type="text"
          placeholder="🔍 ค้นหาสินค้า..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border border-gray-300 rounded-xl px-4 py-2 w-full max-w-md shadow-sm focus:ring-2 focus:ring-blue-500"
        />
        <div className="flex flex-row gap-3">
          <select
            value={brandFilter}
            onChange={(e) => setBrandFilter(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-2 w-full max-w-md shadow-sm focus:ring-2 focus:ring-blue-500"
          >
            <option>ทุกแบรนด์</option>
            {Array.from(new Set(products.map((p) => p.brand?.name))).map(
              (b) =>
                b && (
                  <option key={b} value={b}>
                    {b}
                  </option>
                )
            )}
          </select>
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="border border-gray-300 rounded-xl px-4 py-2 w-full max-w-md shadow-sm focus:ring-2 focus:ring-blue-500"
          >
            <option>ทุกประเภท</option>
            {Array.from(new Set(products.map((p) => p.type?.name))).map(
              (t) =>
                t && (
                  <option key={t} value={t}>
                    {t}
                  </option>
                )
            )}
          </select>
        </div>
      </div>

      {/* ✅ Products grid */}
      {filteredProducts.length === 0 ? (
        <p className="text-center text-gray-500 py-10">ไม่พบสินค้าที่ตรงกับเงื่อนไข</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white border border-gray-200 shadow-lg rounded-xl overflow-hidden flex flex-col"
            >
              <div className="h-48 bg-gray-50 flex items-center justify-center p-4">
                <img
                  src={p.image_url || image_not_found}
                  alt={p.name}
                  onError={(e) =>
                  ((e.currentTarget as HTMLImageElement).src =
                    image_not_found)
                  }
                  className="max-h-full max-w-full object-contain"
                />
              </div>

              <div className="p-4 flex flex-col gap-3 flex-1">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="font-semibold text-lg line-clamp-2">{p.name}</h3>
                  <div className="text-right gap-1 flex flex-col items-end">
                    <div className="text-sm text-gray-500 p-2 bg-gray-300 rounded-lg">
                      {p.brand?.name || 'Unknown'}
                    </div>
                    <div className="text-xs text-gray-400 p-2 bg-gray-300 rounded-lg">
                      {p.type?.name || ''}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="inline-block text-xs bg-gray-100 text-gray-700 py-1 rounded px-2">
                    สต็อก: {p.stock ?? '-'}
                  </span>
                </div>

                <div className="mt-auto flex items-center justify-between gap-4">
                  <div className="text-2xl font-bold text-blue-600">
                    {typeof p.price === 'number'
                      ? p.price.toLocaleString()
                      : p.price}{' '}
                    ฿
                  </div>
                  {p.stock === 0 ? (
                    <p className="bg-gray-400 text-white px-4 py-2 rounded-lg">
                      สินค้าหมด
                    </p>
                  ) : (
                    <button
                      onClick={() => dispatch(addToCart(p))}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-800 transition-colors cursor-pointer duration-300"
                    >
                      หยิบใส่ตะกร้า
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
