/** Выбор опубликованных отзывов: для продукта и для подраздела (по продуктам подраздела). */
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Product } from './products';

export type Review = CollectionEntry<'reviews'>;

const byDateDesc = (a: Review, b: Review) => b.data.date.getTime() - a.data.date.getTime();

const typeOf = (p: Product) => (p.collection === 'courses' ? 'course' : 'seminar');

export async function getPublishedReviews(): Promise<Review[]> {
  return (await getCollection('reviews', (r) => r.data.status === 'published')).sort(byDateDesc);
}

export async function getReviewsFor(product: Product): Promise<Review[]> {
  return (await getPublishedReviews()).filter((r) => r.data.productType === typeOf(product) && r.data.productSlug === product.id);
}

/** Отзывы по списку продуктов (например, всех продуктов подраздела) с названием продукта для подписи. */
export async function getReviewsForProducts(products: Product[]): Promise<{ review: Review; product: Product }[]> {
  const index = new Map(products.map((p) => [`${typeOf(p)}/${p.id}`, p]));
  return (await getPublishedReviews()).flatMap((review) => {
    const product = index.get(`${review.data.productType}/${review.data.productSlug}`);
    return product ? [{ review, product }] : [];
  });
}
