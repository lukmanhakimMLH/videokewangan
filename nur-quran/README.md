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

## Fasa 2 (siap)
- Audio setiap ayat oleh Mishary Alafasy (everyayah.com, dengan sandaran cdn.islamic.network)
- Tekan ▶ pada ayat, atau guna pemain di bawah skrin: ayat sebelum/seterusnya, main berterusan
- Ulang setiap ayat 1x, 2x, 3x, 5x atau tanpa henti; kelajuan 0.75x, 1x, 1.25x
- Ayat yang sedang dibaca bertukar warna dan skrin ikut ayat itu; Bismillah sebelum surah
- Kawalan di skrin kunci (Media Session)

## Seterusnya
- Fasa 3: waktu solat dan kiblat
- Fasa 4: tadabbur, tahajud
- Fasa 5: offline penuh, muat turun audio

## Data
`data/` dijana oleh `tools/build-data.py` daripada api.alquran.cloud
(teks Tanzil `quran-tajweed`, terjemahan Abdullah Muhammad Basmeih).
Terjemahan dan audio qari mempunyai hak cipta. Dapatkan lesen sebelum app dijual.

`reka-bentuk.html` ialah mockup reka bentuk asal. `mockup.html` kini terus membuka app
(widget Waktu Solat menggunakan alamat ini).
