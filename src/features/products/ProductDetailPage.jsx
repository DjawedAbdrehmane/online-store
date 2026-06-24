import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { productService } from '@/services/productService';
import { formatCurrency } from '@/utils/formatCurrency';
import useCartStore, { selectAddItem } from '@/stores/useCartStore';
import useUIStore from '@/stores/useUIStore';
import LazyImage from '@/components/LazyImage/LazyImage';
import Button from '@/components/Button/Button';
import SEOHead from '@/components/SEOHead/SEOHead';
import Spinner from '@/components/Spinner/Spinner';
import styles from './ProductDetailPage.module.scss';

export default function ProductDetailPage() {
  const { slug } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const addItem = useCartStore(selectAddItem);
  const openCartDrawer = useUIStore((s) => s.openCartDrawer);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    setSelectedVariant(null);
    productService.getProductBySlug(slug).then((data) => {
      setProduct(data);
      if (data?.variants?.length) {
        setSelectedVariant(data.variants[0].id);
      }
      setLoading(false);
    });
  }, [slug]);

  const handleAddToCart = () => {
    if (!product) return;
    addItem(product, selectedVariant, quantity);
    openCartDrawer();
  };

  if (loading) return <Spinner />;

  if (!product) {
    return (
      <div className={styles.notFound}>
        <h2>Product Not Found</h2>
        <p>Sorry, we couldn't find the product you're looking for.</p>
        <Button variant="primary" as={Link} to="/shop">
          Back to Shop
        </Button>
      </div>
    );
  }

  const discountPercent = product.compareAtPrice
    ? Math.round(
        ((product.compareAtPrice - product.price) / product.compareAtPrice) *
          100
      )
    : null;

  return (
    <>
      <SEOHead
        title={product.name}
        description={product.description}
      />
      <main className={styles.page}>
        <div className={styles.container}>
          {/* Breadcrumb */}
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <Link to="/shop">Shop</Link>
            <span>/</span>
            <span>{product.name}</span>
          </nav>

          <div className={styles.layout}>
            {/* Gallery */}
            <div className={styles.gallery}>
              <div className={styles.mainImage}>
                <LazyImage
                  src={product.images[0]}
                  alt={product.name}
                  aspectRatio="1/1"
                />
                {discountPercent && (
                  <span className={styles.saleBadge}>-{discountPercent}%</span>
                )}
              </div>
            </div>

            {/* Info */}
            <div className={styles.info}>
              <h1 className={styles.name}>{product.name}</h1>

              {/* Rating */}
              {product.rating && (
                <div className={styles.rating}>
                  <span className={styles.stars}>
                    {'★'.repeat(Math.round(product.rating))}
                    {'☆'.repeat(5 - Math.round(product.rating))}
                  </span>
                  <span className={styles.ratingText}>
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className={styles.pricing}>
                <span className={styles.price}>
                  {formatCurrency(product.price)}
                </span>
                {product.compareAtPrice && (
                  <span className={styles.comparePrice}>
                    {formatCurrency(product.compareAtPrice)}
                  </span>
                )}
                {discountPercent && (
                  <span className={styles.discount}>Save {discountPercent}%</span>
                )}
              </div>

              {/* Description */}
              <p className={styles.description}>{product.description}</p>

              {/* Variants */}
              {product.variants?.length > 0 && (
                <div className={styles.variants}>
                  <label className={styles.label}>Style</label>
                  <div className={styles.variantOptions}>
                    {product.variants.map((v) => (
                      <button
                        key={v.id}
                        className={`${styles.variantBtn} ${
                          selectedVariant === v.id ? styles.selected : ''
                        }`}
                        onClick={() => setSelectedVariant(v.id)}
                      >
                        {v.label}
                        <span className={styles.variantSize}>{v.size}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className={styles.quantitySection}>
                <label className={styles.label}>Quantity</label>
                <div className={styles.quantityControl}>
                  <button
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <Button
                variant="primary"
                size="lg"
                onClick={handleAddToCart}
                className={styles.addToCartBtn}
              >
                Add to Cart — {formatCurrency(product.price * quantity)}
              </Button>

              {/* Features */}
              <ul className={styles.features}>
                <li>✦ Free engraving included</li>
                <li>✦ Premium rose gold finish</li>
                <li>✦ Free shipping over $50</li>
                <li>✦ 30-day satisfaction guarantee</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
