import { Link } from 'react-router-dom';
import { formatCurrency } from '../../utils/formatCurrency';
import useCartStore, {
  selectCartItems,
  selectCartTotal,
  selectRemoveItem,
  selectUpdateQuantity,
  selectClearCart,
} from '../../stores/useCartStore';
import useUIStore, { selectIsCartDrawerOpen } from '../../stores/useUIStore';
import { useScrollLock, useClickOutside } from '../../hooks';
import Button from '../Button/Button';
import styles from './CartDrawer.module.scss';

export default function CartDrawer() {
  const isOpen = useUIStore(selectIsCartDrawerOpen);
  const closeCartDrawer = useUIStore((s) => s.closeCartDrawer);
  const items = useCartStore(selectCartItems);
  const total = useCartStore(selectCartTotal);
  const removeItem = useCartStore(selectRemoveItem);
  const updateQuantity = useCartStore(selectUpdateQuantity);
  const clearCart = useCartStore(selectClearCart);

  useScrollLock(isOpen);
  const drawerRef = useClickOutside(closeCartDrawer);

  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.drawer} ref={drawerRef} role="dialog" aria-label="Shopping cart">
        {/* Header */}
        <div className={styles.header}>
          <h2 className={styles.title}>Your Cart</h2>
          <button
            className={styles.closeBtn}
            onClick={closeCartDrawer}
            aria-label="Close cart"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Items */}
        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <p>Your cart is empty</p>
              <Button variant="primary" onClick={closeCartDrawer} as={Link} to="/shop">
                Continue Shopping
              </Button>
            </div>
          ) : (
            <ul className={styles.list}>
              {items.map((item) => (
                <li key={item.cartKey} className={styles.item}>
                  <div className={styles.itemImage}>
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className={styles.itemInfo}>
                    <Link
                      to={`/product/${item.slug}`}
                      className={styles.itemName}
                      onClick={closeCartDrawer}
                    >
                      {item.name}
                    </Link>
                    {item.variant && (
                      <span className={styles.itemVariant}>{item.variant}</span>
                    )}
                    <span className={styles.itemPrice}>
                      {formatCurrency(item.price)}
                    </span>
                    <div className={styles.itemActions}>
                      <div className={styles.quantity}>
                        <button
                          onClick={() =>
                            updateQuantity(item.cartKey, item.quantity - 1)
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                        >
                          −
                        </button>
                        <span>{item.quantity}</span>
                        <button
                          onClick={() =>
                            updateQuantity(item.cartKey, item.quantity + 1)
                          }
                          aria-label="Increase quantity"
                        >
                          +
                        </button>
                      </div>
                      <button
                        className={styles.removeBtn}
                        onClick={() => removeItem(item.cartKey)}
                        aria-label={`Remove ${item.name}`}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span className={styles.totalPrice}>{formatCurrency(total)}</span>
            </div>
            <p className={styles.shippingNote}>
              Shipping & taxes calculated at checkout
            </p>
            <Button
              variant="primary"
              size="lg"
              as={Link}
              to="/cart"
              onClick={closeCartDrawer}
              className={styles.checkoutBtn}
            >
              View Cart & Checkout
            </Button>
            <button className={styles.clearBtn} onClick={clearCart}>
              Clear Cart
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
