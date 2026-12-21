
import CartList from '@/components/cart/cart-list';
import CartSummary from '@/components/cart/cart-summary';

export default function CartPage() {
  return (
    <main className="container mx-auto py-10">

      <h1 className="mb-8 text-3xl font-bold">
        Shopping Cart
      </h1>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">

        <div className="lg:col-span-2">
          <CartList />
        </div>

        <div>
          <CartSummary />
        </div>

      </div>
    </main>
  );
}
