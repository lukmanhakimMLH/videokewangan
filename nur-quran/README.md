# Nur Quran

App Al-Quran (PWA) dalam Bahasa Melayu, dengan tulisan besar dan boleh zoom.

Buka: https://lukmanhakimmlh.github.io/videokewangan/nur-quran/
Di iPhone: buka dalam Safari, tekan Kongsi, pilih **Add to Home Screen**.

## Fasa 1 (siap)
- 114 surah dan 30 juzuk: teks Uthmani berwarna tajwid, dan terjemahan Melayu (Basmeih)
- Petunjuk warna tajwid: tekan pada mana-mana label warna untuk penerangan
- Saiz tulisan Arab dan terjemahan boleh dilaras berasingan, mod malam, kontras tinggi
- Simpan "terakhir dibaca" secara automatik, penanda (🔖), salin ayat
- Carian surah ikut nama, nombor, atau terus ke ayat (cth. `2:255`)
- Ayat Hari Ini dengan renungan ringkas
- Boleh baca tanpa internet untuk surah yang pernah dibuka

## Seterusnya
- Fasa 2: audio setiap ayat (Mishary Alafasy), ulang ayat
- Fasa 3: waktu solat dan kiblat
- Fasa 4: tadabbur, tahajud
- Fasa 5: offline penuh, muat turun audio

## Data
`data/` dijana oleh `tools/build-data.py` daripada api.alquran.cloud
(teks Tanzil `quran-tajweed`, terjemahan Abdullah Muhammad Basmeih).
Terjemahan dan audio qari mempunyai hak cipta. Dapatkan lesen sebelum app dijual.

`reka-bentuk.html` ialah mockup reka bentuk asal. `mockup.html` kini terus membuka app
(widget Waktu Solat menggunakan alamat ini).
