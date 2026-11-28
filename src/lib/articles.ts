import { getCollection, type CollectionEntry } from 'astro:content';

/**
 * Helper pengambil artikel yang boleh tampil.
 *
 * Aturan: artikel dengan `draft: true` tidak boleh dibangun menjadi halaman,
 * tidak boleh muncul di daftar artikel, tidak boleh masuk sitemap, dan tidak
 * boleh muncul di blok artikel terkait. Astro tetap membuang halaman draft
 * dari build produksi, tetapi daftar artikel dan blok terkait harus disaring
 * manual lewat helper ini.
 *
 * Pola ini sama dengan project teruji: interiorbatam.web.id,
 * interiorbaturaja.web.id, lincahtravel.web.id, laserindopalembang.com, dan
 * sriwijayagrafika.com. Tidak memakai pengecualian dev server, supaya draft
 * tidak pernah tampil bahkan saat `npm run dev`.
 */
export type Artikel = CollectionEntry<'artikel'>;

export async function getPublishedArticles(label?: 'proyek' | 'teknis' | 'blog'): Promise<Artikel[]> {
  const entries = await getCollection('artikel', ({ data }) => {
    if (data.draft) return false;
    if (label && data.label !== label) return false;
    return true;
  });
  return entries.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Apakah satu artikel boleh tampil di halaman publik. */
export function bolehTampil(entry: Artikel): boolean {
  return !entry.data.draft;
}
