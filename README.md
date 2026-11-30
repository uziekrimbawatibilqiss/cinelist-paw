# CineList – Aplikasi Katalog Film dan Serial TV

CineList merupakan aplikasi web katalog film dan serial TV yang dikembangkan untuk memenuhi tugas mata kuliah Pengembangan Aplikasi Web (PAW). Aplikasi ini dibuat menggunakan React dan Vite dengan memanfaatkan TMDB API sebagai sumber data film dan serial TV.

Aplikasi ini memungkinkan pengguna untuk melihat daftar film dan serial TV, mencari berdasarkan judul, melakukan filter dan pengurutan, melihat detail film, serta menyimpan film ke dalam daftar favorit.

## Fitur Aplikasi

1. Home: Menampilkan rekomendasi dan daftar film populer.
2. Katalog Film: Menampilkan daftar film dan serial TV dengan fitur pencarian, filter, pengurutan, dan pagination.
3. Detail Film: Menampilkan informasi detail film berdasarkan ID.
4. Favorites: Menampilkan daftar film yang telah ditambahkan ke favorit.
5. Review Form: Menyediakan formulir untuk memberikan ulasan dengan validasi input.
6. Responsive Navigation: Menyediakan navigasi antarhalaman menggunakan React Router.

## Teknologi yang Digunakan

- React: Library JavaScript untuk membangun antarmuka pengguna.
- Vite: Build tool dan development server.
- JavaScript: Bahasa pemrograman yang digunakan dalam pengembangan aplikasi.
- React Router DOM: Mengatur navigasi dan routing antarhalaman.
- Context API: Mengelola state global daftar favorit.
- TMDB API: Menyediakan data film dan serial TV.
- CSS: Mengatur tampilan dan desain antarmuka.
- localStorage: Menyimpan data favorit pada browser.

## Penjelasan Implementasi

### 1. Routing

Aplikasi menggunakan React Router DOM untuk mengatur perpindahan halaman secara client-side tanpa harus memuat ulang seluruh halaman.

Routing yang digunakan:

- `/` : Halaman Home.
- `/movies` : Halaman katalog film dan serial TV.
- `/movies/:id` : Halaman detail film berdasarkan ID.
- `/favorites` : Halaman daftar film favorit.

Pada halaman detail digunakan dynamic routing dengan parameter `:id` untuk mengambil dan menampilkan informasi film sesuai ID yang dipilih.

### 2. State Management

Pengelolaan state dalam aplikasi menggunakan beberapa pendekatan:

- Local State: Menggunakan `useState` untuk mengelola data pencarian, filter, pengurutan, dan input formulir.
- Global State: Menggunakan Context API melalui `FavoritesContext` untuk mengelola daftar favorit agar dapat diakses oleh berbagai komponen.
- URL State: Menggunakan `useSearchParams` untuk menyimpan parameter pencarian dan filter pada URL.
- Persistent State: Menggunakan `localStorage` untuk menyimpan daftar favorit sehingga data tetap tersedia setelah halaman dimuat ulang.

### 3. API

Aplikasi menggunakan TMDB API (The Movie Database API) untuk mengambil data film dan serial TV.

Proses komunikasi dengan API dipisahkan ke dalam file `src/services/tmdb.js` agar pengelolaan data lebih terstruktur.

Data dari API digunakan untuk menampilkan daftar film, poster, informasi film, dan detail film berdasarkan ID.

Aplikasi juga menyediakan kondisi loading ketika data sedang dimuat dan penanganan error ketika proses pengambilan data mengalami kendala.

### 4. Custom Hooks

Aplikasi menggunakan custom hook bernama `useMovies` yang berada di folder `src/hooks`.

Custom hook ini digunakan untuk membantu mengelola proses pengambilan data film dari API sehingga logika pengambilan data dapat digunakan kembali oleh halaman yang membutuhkan.

### 5. Komponen Reusable

Aplikasi memiliki beberapa komponen yang dapat digunakan kembali, yaitu:

- `Navbar`: Menampilkan navigasi utama aplikasi.
- `Layout`: Mengatur tata letak halaman.
- `MovieCard`: Menampilkan informasi singkat film.
- `Loading`: Menampilkan indikator ketika data sedang dimuat.
- `ReviewForm`: Menampilkan formulir untuk memberikan ulasan.

Penggunaan komponen reusable membantu membuat kode lebih terstruktur dan mengurangi pengulangan kode.

### 6. Struktur Folder

Struktur folder aplikasi CineList adalah sebagai berikut:

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Layout.jsx
│   ├── ReviewForm.jsx
│   ├── MovieCard.jsx
│   └── Loading.jsx
│
├── pages/
│   ├── Home.jsx
│   ├── Movies.jsx
│   ├── MovieDetail.jsx
│   └── Favorites.jsx
│
├── hooks/
│   └── useMovies.js
│
├── services/
│   └── tmdb.js
│
├── context/
│   └── FavoritesContext.jsx
│
├── App.jsx
├── App.css
├── index.css
└── main.jsx
```

Keterangan:

- `components`: Menyimpan komponen antarmuka yang dapat digunakan kembali.
- `pages`: Menyimpan komponen halaman aplikasi.
- `hooks`: Menyimpan custom hooks.
- `services`: Mengelola komunikasi dan pengambilan data dari API.
- `context`: Mengelola state global aplikasi.
- `App.jsx`: Mengatur routing aplikasi.
- `main.jsx`: Menjadi titik awal aplikasi React.

## Cara Menjalankan Aplikasi

1. Clone repository:

```bash
git clone https://github.com/uziekrimbawatibilqiss/cinelist-paw.git
```

2. Masuk ke folder project:

```bash
cd cinelist-paw
```

3. Install dependencies:

```bash
npm install
```

4. Buat file `.env.local` pada folder utama project dan masukkan API key TMDB:

```env
VITE_TMDB_API_KEY=....
```

5. Jalankan aplikasi dalam mode development:

```bash
npm run dev
```

6. Untuk membuat build production:

```bash
npm run build
```

## Deployment

Aplikasi CineList telah di-deploy menggunakan Vercel dan dapat diakses melalui tautan berikut:

https://cinelist-paw.vercel.app/

## Repository GitHub

https://github.com/uziekrimbawatibilqiss/cinelist-paw

---

Dibuat sebagai bagian dari tugas mata kuliah Pengembangan Aplikasi Web (PAW).