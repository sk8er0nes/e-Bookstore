import { Link } from "wouter";
import { useCart } from "./CartStore";
import { money, subtotal } from "./shopRules";

export default function CartPage() {
  const { cart, removeFromCart, modifyQuantity } = useCart();

  return (
    <section className="container page">
      <h1>Shopping cart</h1>
      {!cart.length ? (
        <p>
          Your cart is empty. <Link href="/books">Shop books</Link>.
        </p>
      ) : (
        <>
          <ul className="list-group mb-4">
            {cart.map((item) => (
              <li
                key={item.bookId}
                className="list-group-item d-flex flex-wrap gap-3 justify-content-between align-items-center"
              >
                <div>
                  <strong>{item.title}</strong>
                  <div>{money(item.priceCents)} each</div>
                  {item.quantity > item.stock && (
                    <div className="text-danger">
                      {item.stock} in stock
                    </div>
                  )}
                </div>
                <div className="d-flex flex-wrap align-items-center gap-2">
                  <button
                    className="btn btn-outline-secondary"
                    aria-label={`Decrease quantity of ${item.title}`}
                    disabled={item.quantity <= 1 || !item.stock}
                    onClick={() => {
                      if (item.quantity > 0) {
                        modifyQuantity(item, item.quantity - 1)
                      }
                    }}
                  >−</button>
                  <span>{item.quantity}</span>
                  <button
                    className="btn btn-outline-secondary"
                    aria-label={`Increase quantity of ${item.title}`}
                    disabled={item.quantity >= item.stock}
                    onClick={() => {
                      if (item.quantity < item.stock) {
                        modifyQuantity(item, item.quantity + 1)
                      }
                    }}
                  >+</button>
                  <strong>
                    {money(item.quantity * item.priceCents)}
                  </strong>
                  <button
                    className="btn btn-outline-danger"
                    aria-label={`Remove ${item.title}`}
                    onClick={() => {
                      removeFromCart(item);
                    }}
                  >Remove</button>
                </div>
              </li>
            ))}
          </ul>
          <p className="fs-5">
            <strong>Subtotal {money(subtotal(cart))}</strong>
          </p>

          <div className="mt-3">
            <Link href="/books">Continue shopping</Link>
          </div>
        </>
      )}
    </section>
  );
}
