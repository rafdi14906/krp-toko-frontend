type PaginationItem = number | '...';

export const generatePagination = (
  current: number,
  last: number,
  windowSize = 2
): PaginationItem[] => {
  if (last <= 1) return [1];

  // Tampilkan semua halaman jika jumlahnya kecil
  if (last <= windowSize * 2 + 5) {
    return Array.from({ length: last }, (_, i) => i + 1);
  }

  const items: PaginationItem[] = [1];
  const leftWindow = Math.max(2, current - windowSize);
  const rightWindow = Math.min(last - 1, current + windowSize);

  // Ellipsis kiri
  if (leftWindow > 2) items.push('...');

  // Halaman tengah
  for (let i = leftWindow; i <= rightWindow; i++) {
    items.push(i);
  }

  // Ellipsis kanan
  if (rightWindow < last - 1) items.push('...');

  items.push(last);
  return items;
};