INTERPLACE - PRAKTIKUM MODUL 15

Isi aplikasi mengikuti alur Modul 15:
- Login pengguna (akun awal user1 / pass1)
- Data pengguna disimpan melalui SQLite pada perangkat native; mode browser memakai localStorage sebagai fallback
- Edit nama pemakai, nama lengkap, dan kata kunci
- Ambil foto menggunakan kamera / galeri
- Ambil waktu dan koordinat GPS
- Reverse geocoding untuk memperoleh alamat
- Tambah event untuk mengambil foto berikutnya

CARA MENJALANKAN DI WINDOWS
1. Ekstrak ZIP.
2. Buka folder InterPlace_Modul15 di VS Code.
3. Buka Terminal pada folder yang berisi package.json.
4. Jalankan:
   npm install
   npm run dev
5. Buka alamat localhost yang muncul di terminal.

CATATAN PENTING
- Browser biasa dapat menguji tampilan dan login. Kamera/GPS memerlukan izin browser, HTTPS/localhost, dan perangkat yang mendukung.
- Untuk fitur native Android:
   npm install
   npx cap add android
   npm run build
   npx cap sync android
   npx cap open android
  Lanjutkan build APK melalui Android Studio.
- Modul asli menggunakan Ionic/Vue versi lama dan plugin Ionic Native. ZIP ini memakai Capacitor 7 + Ionic Vue 8 agar lebih cocok dengan toolchain modern, tetapi alur dan fitur praktikum dipertahankan.
- SQLite native membutuhkan platform Android. Di browser, aplikasi memakai localStorage sebagai fallback agar dapat dicoba tanpa perangkat.
- Reverse geocoding menggunakan layanan Nominatim OpenStreetMap dan membutuhkan internet.
