import { useDispatch } from 'react-redux';
import { addToCart } from '../feature/cartSlice';
import type { Product } from '../services/productApi';

interface Props {
  product: Product;
}

export default function ProductModal({ product }: Props) {
  const dispatch = useDispatch();

  return (
    <div>
      <h2>{product.name}</h2>
      <p>ราคา {product.price}฿</p>
      <p>รายละเอียด: {product.description}</p>
      <button onClick={() => dispatch(addToCart(product))}>หยิบใส่ตะกร้า</button>
    </div>
  );
}
