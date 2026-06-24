import { useEffect, useState, useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { productService } from '@/services/productService';
import ProductCard from '@/components/ProductCard/ProductCard';
import SEOHead from '@/components/SEOHead/SEOHead';
import Spinner from '@/components/Spinner/Spinner';
import styles from './ProductListingPage.module.scss';

export default function ProductListingPage() {
  const { collection } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [collectionInfo, setCollectionInfo] = useState(null);

  const sortBy = searchParams.get('sort') || 'featured';

  useEffect(() => {
    setLoading(true);
    const fetchProducts = collection
      ? productService.getProductsByCollection(collection)
      : productService.getAllProducts();

    fetchProducts.then((data) => {
      setProducts(data);
      setLoading(false);
    });

    if (collection) {
      productService.getCollectionBySlug(collection).then(setCollectionInfo);
    } else {
      setCollectionInfo(null);
    }
  }, [collection]);

  const sortedProducts = useMemo(() => {
    const sorted = [...products];
    switch (sortBy) {
      case 'price-asc':
        return sorted.sort((a, b) => a.price - b.price);
      case 'price-desc':
        return sorted.sort((a, b) => b.price - a.price);
      case 'name-asc':
        return sorted.sort((a, b) => a.name.localeCompare(b.name));
      case 'rating':
        return sorted.sort((a, b) => b.rating - a.rating);
      default:
        return sorted;
    }
  }, [products, sortBy]);

  const handleSort = (value) => {
    setSearchParams({ sort: value });
  };

  const pageTitle = collectionInfo?.name || 'All Products';

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={collectionInfo?.description || 'Browse our complete collection of couple bracelets'}
      />
      <main className={styles.page}>
        <div className={styles.container}>
          {/* Header */}
          <div className={styles.header}>
            <div>
              <h1 className={styles.title}>{pageTitle}</h1>
              {collectionInfo?.description && (
                <p className={styles.description}>{collectionInfo.description}</p>
              )}
            </div>
            <div className={styles.controls}>
              <span className={styles.count}>
                {sortedProducts.length} product{sortedProducts.length !== 1 ? 's' : ''}
              </span>
              <select
                className={styles.sort}
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
                aria-label="Sort products"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="name-asc">Name: A to Z</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {/* Grid */}
          {loading ? (
            <Spinner />
          ) : sortedProducts.length === 0 ? (
            <div className={styles.empty}>
              <p>No products found in this collection.</p>
            </div>
          ) : (
            <div className={styles.grid}>
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
