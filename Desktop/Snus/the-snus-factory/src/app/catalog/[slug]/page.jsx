import { notFound } from 'next/navigation';
import { products, getProductBySlug } from '@/data/products';
import ProductDetail from '@/components/catalog/ProductDetail';

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export default function ProductPage({ params }) {
  const product = getProductBySlug(params.slug);

  if (!product) {
    notFound();
  }

  return <ProductDetail product={product} />;
}