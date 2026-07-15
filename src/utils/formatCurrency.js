export function formatRupiah(value) {
  const numericValue = Number(value) || 0;
  const rupiahValue = numericValue * 16000;

  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(rupiahValue);
}
