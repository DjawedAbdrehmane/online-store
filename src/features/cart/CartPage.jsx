import { Link } from 'react-router-dom';
import { formatCurrency } from '@/utils/formatCurrency';
import useCartStore, {
  selectCartItems,
  selectCartTotal,
  selectRemoveItem,
  selectUpdateQuantity,
  selectClearCart,
} from '@/stores/useCartStore';
import Button from '@/components/Button/Button';
import SEOHead from '@/components/SEOHead/SEOHead';
import styles from './CartPage.module.scss';

export default function CartPage() {
  const items = useCartStore(selectCartItems);
  const total = useCartStore(selectCartTotal);
  const removeItem = useCartStore(selectRemoveItem);
  const updateQuantity = useCartStore(selectUpdateQuantity);
  const clearCart = useCartStore(selectClearCart);

  const shippingThreshold = 50;
  const freeShipping = total >= shippingThreshold;
  const shippingRemaining = shippingThreshold - total;

  return (
    <>
      <SEOHead title="Cart" description="Review your cart and proceed to checkout" />
      <main className={styles.page}>
        <div className={styles.container}>
          <h1 className={styles.title}>Your Cart</h1>

          {items.length === 0 ? (
            <div className={styles.empty}>
              <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <p>Your cart is empty</p>
              <Button variant="primary" as={Link} to="/shop">
                Start Shopping
              </Button>
            </div>
          ) : (
            <div className={styles.layout}>
              {/* Items */}
              <div className={styles.itemsSection}>
                {/* Free Shipping Progress */}
                {!freeShipping && (
                  <div className={styles.shippingProgress}>
                    <p>
                      You're <strong>{formatCurrency(shippingRemaining)}</strong> away
                      from free shipping!
                    </p>
                    <div className={styles.progressBar}>
                      <div
                        className={styles.progressFill}
                        style={{
                          width: `${Math.min((total / shippingThreshold) * 100, 100)}%`,
                        }}
                      />
                    </div>
                  </div>
                )}
                {freeShipping && (
                  <div className={styles.freeShippingBanner}>
                    🎉 You've qualified for free shipping!
                  </div>
                )}

                {/* Cart Items */}
                <ul className={styles.list}>
                  {items.map((item) => (
                    <li key={item.cartKey} className={styles.item}>
                      <div className={styles.itemImage}>
                        <img src={item.image} alt={item.name} />
                      </div>
                      <div className={styles.itemDetails}>
                        <Link to={`/product/${item.slug}`} className={styles.itemName}>
                          {item.name}
                        </Link>
                        {item.variant && (
                          <span className={styles.itemVariant}>{item.variant}</span>
                        )}
                        <span className={styles.itemPrice}>
                          {formatCurrency(item.price)}
                        </span>
                      </div>
                      <div className={styles.itemActions}>
                        <div className={styles.quantity}>
                          <button
                            onClick={() =>
                              updateQuantity(item.cartKey, item.quantity - 1)
                            }
                            disabled={item.quantity <= 1}
                          >
                            −
                          </button>
                          <span>{item.quantity}</span>
                          <button
                            onClick={() =>
                              updateQuantity(item.cartKey, item.quantity + 1)
                            }
                          >
                            +
                          </button>
                        </div>
                        <span className={styles.lineTotal}>
                          {formatCurrency(item.price * item.quantity)}
                        </span>
                        <button
                          className={styles.removeBtn}
                          onClick={() => removeItem(item.cartKey)}
                          aria-label={`Remove ${item.name}`}
                        >
                          ✕
                        </button>
                      </div>
                    </li>
                  ))}
                </ul>

                <button className={styles.clearAll} onClick={clearCart}>
                  Clear Cart
                </button>
              </div>

              {/* Summary */}
              <aside className={styles.summary}>
                <h2 className={styles.summaryTitle}>Order Summary</h2>
                <div className={styles.summaryRow}>
                  <span>Subtotal</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <div className={styles.summaryRow}>
                  <span>Shipping</span>
                  <span>{freeShipping ? 'Free' : 'Calculated at checkout'}</span>
                </div>
                <div className={`${styles.summaryRow} ${styles.totalRow}`}>
                  <span>Total</span>
                  <span>{formatCurrency(total)}</span>
                </div>
                <Button variant="primary" size="lg" className={styles.checkoutBtn}>
                  Proceed to Checkout
                </Button>
                <Link to="/shop" className={styles.continueLink}>
                  ← Continue Shopping
                </Link>
              </aside>
            </div>
          )}
        </div>
      </main>
    </>
  );
}
