# Berat Ideal

App (PWA) untuk turunkan berat badan sehingga capai berat ideal: pemakanan, gym 3–5 hari seminggu, timbang harian dan progres.

**Ciri utama**
- **Hari Ini:** timbang berat pagi (trend purata 7 hari), sasaran kalori/protein/air, checklist harian, sesi gym hari ini.
- **Makan:** ✍️ taip apa yang dimakan (cth "nasi lemak, 2 telur, teh o kosong") → app padankan dengan ~100 makanan Malaysia & kira kalori/protein — percuma, tanpa internet. Juga carian, makanan sendiri, butang "selalu makan", dan 3 menu contoh yang diskala ikut sasaran.
- **Gym:** pelan ikut 3/4/5 hari. Setiap senaman ada gambar orang sebenar (posisi mula ↔ akhir), langkah, kesilapan biasa dan **tutorial bersuara**. Mod **Ikut Saya** kira rep dengan suara & mula pemasa rehat. **Kardio berpandu** (treadmill, basikal, elliptical, rowing, stair climber) dengan fasa & suara jurulatih. Pilih alat yang ada di gym — senaman diganti automatik.
- **Progres:** graf, ringkasan, analisis mingguan adaptif (cadang laras kalori), pencapaian, ukuran badan.

**Snap gambar AI (pilihan, berbayar):** tersembunyi dalam Tetapan → "Snap gambar makanan dengan AI". Hanya muncul di tab Makan jika API key Anthropic dimasukkan. Key disimpan dalam phone sahaja dan tidak dimasukkan dalam backup.

**Fail**
- `data.js` — senaman, kardio, teks suara.
- `media/ex/<id>-0.jpg / -1.jpg` — gambar senaman. `media/voice/*.mp3` — suara BM.
- Video sendiri: letak `media/video/<id>.mp4` dan tambah `<id>: true` dalam `VIDEOS` di `data.js`.

**Sebelum dijual (penting)**
- Gambar senaman dari [free-exercise-db](https://github.com/yuhonas/free-exercise-db): pemiliknya menyatakan hak cipta gambar tidak pasti untuk kegunaan komersial — gantikan dengan video/gambar sendiri atau yang berlesen.
- Suara dijana dengan gTTS (Google Translate TTS) — gantikan dengan TTS berlesen komersial atau rakaman suara sebenar.
- Panggilan AI terus dari browser dengan key pengguna sesuai untuk kegunaan sendiri; untuk produk berbayar, pindahkan ke server (akaun pengguna + langganan).

Data disimpan dalam browser phone sahaja.
