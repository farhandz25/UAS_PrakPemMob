export function getProductImage(product) {
  if (product?.thumbnail) {
    return product.thumbnail;
  }

  if (Array.isArray(product?.images) && product.images.length > 0) {
    return product.images[0];
  }

  return 'https://dummyjson.com/image/400x300/2563eb/ffffff?text=KampusMarket';
}

export function normalizeProduct(product) {
  return {
    id: product.id,
    title: product.title || 'Produk Kampus',
    description: product.description || 'Barang pilihan mahasiswa.',
    category: product.category || 'general',
    price: Number(product.price) || 0,
    rating: Number(product.rating) || 0,
    stock: Number(product.stock) || 0,
    brand: product.brand || 'KampusMarket',
    thumbnail: getProductImage(product),
    images: Array.isArray(product.images)
  ? product.images
  : [product.images || getProductImage(product)],
  };
}
