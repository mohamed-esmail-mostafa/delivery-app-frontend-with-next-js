import useCart from '@/hooks/cart/use-cart';
import { CartProduct } from '@/types/cart';

interface Props {
  product: CartProduct;
}

export default function AddToCartButton({ product }: Props) {
  const { addItem } = useCart();

  const handleAddToCart = () => {
    console.log("product" , product)
    addItem(product, 1);
  };
  return (
     <button
      type="button"
      onClick={handleAddToCart}
      className="rounded-lg bg-primary px-4 py-2 text-white"
    >
      Add To Cart
    </button>
  )
}
