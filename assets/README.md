# Assets — workspace editable (v1.1)

**User hanya menyediakan logo.** Coding agent wajib mengisi foto/reference (jika tersedia), render ilustratif, metadata dan model dari sumber yang dapat digunakan. Folder ini adalah template input yang akan diisi oleh agent, bukan koleksi foto atau GLB yang sudah diunduh.

- Taruh logo yang diberikan Galih di brand/logo.svg atau brand/logo.png.
- Foto komponen menggunakan file stabil sesuai components/catalog.json. Agent mengisi gambar sementara yang sah atau membuat ilustrasi sendiri. Penggantian gambar tidak boleh memerlukan perubahan kode UI.
- vehicle/body.webp dan vehicle/body-mobile.webp adalah render/body mobil Xpander ketika model layak ditemukan. vehicle/exploded.webp adalah poster exploded yang sesuai scene. Render dari GLB/Blender yang sama jika memungkinkan. Gambar AI hanya fallback ilustrasi.
- models/xpander-2020-high.glb dan models/xpander-2020-low.glb: hanya jika kandidat model sah lolos inspect. Jika proxy orisinal, pakai nama model tersendiri tanpa mengesankan aset Xpander.
- facilities/: foto situs resmi Autoaska yang digunakan untuk demo, atau ilustrasi temporary berlabel jika tidak dapat dipakai.
- asset-register.csv mencatat provenance, izin/lisensi dan status. Sumber kandidat, bukan file sudah tersedia.

Agent wajib menyiapkan pipeline copy/optimasi **assets/ → public/assets/** dengan path relatif identik untuk file runtime yang dipilih. Folder assets/ menyimpan aset yang bisa diganti; hanya file runtime yang sudah diperiksa masuk output public. Jangan menyalin asset-register privat atau source model mentah tanpa perlu. Gunakan file aktual yang terlihat; bila tidak ada gambar yang dapat dikumpulkan, buat illustration fallback orisinal dan simpan sebagai .webp di nama yang ditetapkan. Tidak ada hotlink di demo.

Untuk mengganti: simpan gambar pengganti di path yang sama (format benar), update source/status pada catalog/register, jalankan pnpm assets:sync lalu pnpm build. Aset berformat SVG/PNG yang berbeda bisa memakai path baru melalui catalog. Jangan menyimpan file private/CAD/BOM.
