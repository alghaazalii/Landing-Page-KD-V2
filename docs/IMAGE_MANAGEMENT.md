# Image Management Guide

Panduan lengkap untuk mengelola gambar di Karya Dekoratif website.

## Struktur Image

Semua path image disimpan di: `/lib/constants/images.ts`

```typescript
export const IMAGES = {
  heroBackground: '/images/hero-background.jpg',
  property1: '/images/property-1.jpg',
  property2: '/images/property-2.jpg',
  property3: '/images/property-3.jpg',
  property4: '/images/property-4.jpg',
  teamImage: '/images/team-image.jpg',
};
```

## Cara Mengganti Gambar

### Step 1: Upload Gambar ke Folder Public
1. Letakkan gambar Anda di folder: `/public/images/`
2. Pastikan nama file sesuai dengan nama yang terdaftar di `IMAGES`

Contoh:
- Untuk hero background: `/public/images/hero-background.jpg`
- Untuk property 1: `/public/images/property-1.jpg`
- Untuk team image: `/public/images/team-image.jpg`

### Step 2: Update Path di Constants
Edit file `/lib/constants/images.ts` dan ubah path sesuai nama file Anda.

```typescript
export const IMAGES = {
  heroBackground: '/images/my-custom-hero.jpg',  // ✓ Gambar baru
  property1: '/images/my-property-1.jpg',
  // ... dst
};
```

### Step 3: Automatic Fallback
Jika gambar belum ada di `/public/images/`, system akan otomatis menggunakan fallback image dari `FALLBACK_IMAGES` untuk development.

## Daftar Gambar yang Digunakan

| Nama | Lokasi | Ukuran Rekomendasi | Format |
|------|--------|-------------------|--------|
| `heroBackground` | Hero Section | 1920x1080px | JPG/PNG |
| `property1` | Portfolio Item 1 | 600x400px | JPG/PNG |
| `property2` | Portfolio Item 2 | 600x400px | JPG/PNG |
| `property3` | Portfolio Item 3 | 600x400px | JPG/PNG |
| `property4` | Portfolio Item 4 | 600x400px | JPG/PNG |
| `teamImage` | Stats Section | 600x400px | JPG/PNG |

## Komponen yang Menggunakan Images

### 1. Hero Section (`/components/hero.tsx`)
- Menggunakan: `heroBackground`
- Full-width background image

### 2. Portfolio Section (`/components/portfolio.tsx`)
- Menggunakan: `property1`, `property2`, `property3`, `property4`
- Tampilan di grid 2 kolom

### 3. Stats Section (`/components/stats.tsx`)
- Menggunakan: `teamImage`
- Tampilan di bagian bawah stats

## Contoh Lengkap

### Mengganti Hero Background

1. Siapkan gambar dengan ukuran `1920x1080px`
2. Save sebagai `/public/images/hero-background.jpg`
3. Update `/lib/constants/images.ts`:
   ```typescript
   heroBackground: '/images/hero-background.jpg',
   ```
4. Selesai! Hero section akan menampilkan gambar baru

### Mengganti Property Images

1. Siapkan 4 gambar masing-masing `600x400px`
2. Save sebagai:
   - `/public/images/property-1.jpg`
   - `/public/images/property-2.jpg`
   - `/public/images/property-3.jpg`
   - `/public/images/property-4.jpg`
3. Update `/lib/constants/images.ts`
4. Selesai! Portfolio akan menampilkan gambar-gambar baru

## Tips Optimasi

- Gunakan format JPG untuk foto dengan banyak warna
- Gunakan format PNG untuk gambar dengan transparansi
- Kompres gambar sebelum upload untuk performance yang lebih baik
- Ukuran file ideal: 100KB - 300KB per gambar

## Fallback Images

Jika Anda ingin menambahkan fallback image baru:

1. Edit `/lib/constants/images.ts`
2. Tambahkan URL baru di `FALLBACK_IMAGES`:
   ```typescript
   export const FALLBACK_IMAGES = {
     heroBackground: 'https://....',  // URL baru
     // ... dst
   };
   ```

## Troubleshooting

### Gambar tidak muncul di hero section
- Pastikan path benar di `/lib/constants/images.ts`
- Pastikan file ada di `/public/images/`
- Clear browser cache (Ctrl+Shift+Delete)

### Gambar terlihat pecah/blur
- Ukuran file terlalu kecil
- Upload ulang dengan resolusi yang lebih tinggi

### Fallback image muncul terus
- File di `/public/images/` tidak ditemukan
- Pastikan nama file match dengan path di `IMAGES`
