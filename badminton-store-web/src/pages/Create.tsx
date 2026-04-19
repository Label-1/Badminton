// src/pages/Create.tsx
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '../app/store';
import { createProduct, updateProduct, fetchProductById } from '../services/productApi';
import { useParams, } from 'react-router-dom';


export default function Create() {
  const dispatch = useDispatch<AppDispatch>();
  const { loading } = useSelector((state: RootState) => state.products);
  const { brands, types } = useSelector((state: RootState) => state.brandtype);


  const [form, setForm] = useState({
    id: 0,
    name: '',
    price: '',
    stock: '',
    image_url: '', // base64 image string
    description: '',
    brandName: '',
    typeName: '',
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // ✅ handle upload image (convert to base64)
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setForm((prev) => ({ ...prev, image_url: reader.result as string }));
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const payload = {
      name: form.name,
      price: Number(form.price),
      stock: Number(form.stock),
      image_url: form.image_url, // ✅ base64 string
      description: form.description,
      brand: { name: form.brandName },
      type: { name: form.typeName },
    };

    try {
      if (form.id) {
        await dispatch(updateProduct({ id: form.id, data: payload })).unwrap();
        alert('แก้ไขสินค้าเรียบร้อย ✅');
      } else {
        await dispatch(createProduct(payload)).unwrap();
        alert('เพิ่มสินค้าเรียบร้อย ✅');
      }

      setForm({
        id: 0,
        name: '',
        price: '',
        stock: '',
        image_url: '',
        description: '',
        brandName: '',
        typeName: '',
      });
    } catch (err) {
      console.error(err);
      alert('เกิดข้อผิดพลาดในการบันทึกสินค้า ❌');
    }
  };

  const { id } = useParams<{ id?: string }>();
  const editId = id ? Number(id) : 0;

  // โหลดข้อมูลสินค้าเดิมถ้ามี id
  useEffect(() => {
    if (editId) {
      console.log("🧩 เริ่มโหลดสินค้า ID:", editId, fetchProductById);
      const action = dispatch(fetchProductById(editId));
      console.log("action:", action);
      action
        .unwrap()
        .then((p) => {
          console.log("✅ โหลดสำเร็จ", p);
          setForm({
            id: p.id,
            name: p.name,
            price: String(p.price),
            stock: String(p.stock),
            image_url: p.image_url,
            description: p.description || '',
            brandName: p.brand?.name || '',
            typeName: p.type?.name || '',
          });
        })
        .catch((err) => {
          console.error("❌ โหลดข้อมูลสินค้าไม่สำเร็จ:", err);
          alert("เกิดข้อผิดพลาดในการโหลดสินค้า");
        });
    }
  }, [editId, dispatch]);




  return (
    <div className="max-w-2xl mx-auto bg-white shadow-lg rounded-2xl border shadow p-6">
      <h2 className="text-2xl font-semibold mb-6">
        {form.id ? '✏️ แก้ไขสินค้า' : '➕ เพิ่มสินค้าใหม่'}
      </h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Product Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">ชื่อสินค้า</label>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Price + Stock */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">ราคา (฿)</label>
            <input
              type="number"
              name="price"
              value={form.price}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">สต็อก</label>
            <input
              type="number"
              name="stock"
              value={form.stock}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* ✅ Image Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">เลือกรูปสินค้า</label>
          <div className='border border-gray-300 rounded-lg px-3 py-2 hover:ring-2 hover:ring-blue-500 hover:cursor-pointer'>
            <input type="file" accept="image/*" onChange={handleFileChange} />
            {form.image_url && (
              <img
                src={form.image_url}
                alt="preview"
                className="mt-3 w-40 h-40 object-cover rounded-xl border"
              />
            )}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">คำอธิบาย</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Brand + Type */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              แบรนด์
            </label>
            <input
              list="brands"
              name="brandName"
              value={form.brandName}
              onChange={handleChange}
              placeholder="เลือกหรือพิมพ์แบรนด์ใหม่"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="brands">
              {brands.map((b) => (
                <option key={b.id} value={b.name} />
              ))}
            </datalist>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              ประเภทสินค้า
            </label>
            <input
              list="types"
              name="typeName"
              value={form.typeName}
              onChange={handleChange}
              placeholder="เลือกหรือพิมพ์ประเภทใหม่"
              className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500"
            />
            <datalist id="types">
              {types.map((t) => (
                <option key={t.id} value={t.name} />
              ))}
            </datalist>
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className={`w-full py-2 mt-4 rounded-lg text-white font-medium transition ${loading ? 'bg-blue-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
        >
          {loading ? 'กำลังบันทึก...' : 'บันทึกสินค้า'}
        </button>
      </form>
    </div>
  );
}
