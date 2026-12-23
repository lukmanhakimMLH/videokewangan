#!/usr/bin/env python3
"""Bina data Al-Quran untuk app Nur Quran.

Muat turun teks bertajwid (quran-tajweed) dan terjemahan Melayu Basmeih (ms.basmeih)
dari api.alquran.cloud, kemudian tulis:
  data/index.json      senarai 114 surah, permulaan 30 juzuk, ayat sajdah
  data/s/001.json ...  ayat setiap surah: [teks tajwid, terjemahan, juzuk, halaman]

Guna: python3 tools/build-data.py   (dari folder nur-quran/)
"""
import json, os, re, sys, urllib.request

API = "https://api.alquran.cloud/v1/"
HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "data")

NAMA = ["Al-Fatihah", "Al-Baqarah", "Ali 'Imran", "An-Nisa'", "Al-Ma'idah", "Al-An'am", "Al-A'raf", "Al-Anfal",
        "At-Taubah", "Yunus", "Hud", "Yusuf", "Ar-Ra'd", "Ibrahim", "Al-Hijr", "An-Nahl", "Al-Isra'", "Al-Kahf",
        "Maryam", "Taha", "Al-Anbiya'", "Al-Hajj", "Al-Mu'minun", "An-Nur", "Al-Furqan", "Asy-Syu'ara'", "An-Naml",
        "Al-Qasas", "Al-'Ankabut", "Ar-Rum", "Luqman", "As-Sajdah", "Al-Ahzab", "Saba'", "Fatir", "Yasin",
        "As-Saffat", "Sad", "Az-Zumar", "Ghafir", "Fussilat", "Asy-Syura", "Az-Zukhruf", "Ad-Dukhan", "Al-Jathiyah",
        "Al-Ahqaf", "Muhammad", "Al-Fath", "Al-Hujurat", "Qaf", "Az-Zariyat", "At-Tur", "An-Najm", "Al-Qamar",
        "Ar-Rahman", "Al-Waqi'ah", "Al-Hadid", "Al-Mujadalah", "Al-Hasyr", "Al-Mumtahanah", "As-Saff",
        "Al-Jumu'ah", "Al-Munafiqun", "At-Taghabun", "At-Talaq", "At-Tahrim", "Al-Mulk", "Al-Qalam", "Al-Haqqah",
        "Al-Ma'arij", "Nuh", "Al-Jinn", "Al-Muzzammil", "Al-Muddaththir", "Al-Qiyamah", "Al-Insan", "Al-Mursalat",
        "An-Naba'", "An-Nazi'at", "'Abasa", "At-Takwir", "Al-Infitar", "Al-Mutaffifin", "Al-Insyiqaq", "Al-Buruj",
        "At-Tariq", "Al-A'la", "Al-Ghasyiyah", "Al-Fajr", "Al-Balad", "Asy-Syams", "Al-Lail", "Ad-Duha",
        "Al-Insyirah", "At-Tin", "Al-'Alaq", "Al-Qadr", "Al-Bayyinah", "Az-Zalzalah", "Al-'Adiyat", "Al-Qari'ah",
        "At-Takathur", "Al-'Asr", "Al-Humazah", "Al-Fil", "Quraisy", "Al-Ma'un", "Al-Kauthar", "Al-Kafirun",
        "An-Nasr", "Al-Masad", "Al-Ikhlas", "Al-Falaq", "An-Nas"]


def get(path):
    with urllib.request.urlopen(API + path, timeout=180) as r:
        return json.load(r)["data"]


def clean(text):
    text = re.sub(r"\[([a-z]):\d+\[", r"[\1[", text)               # buang id: [h:12[ -> [h[
    text = re.sub(r"(?<!\[[a-z])\[(?![a-z]\[)([^\[\]]*)\]", r"\1", text)       # kurungan tanpa kod (cth. 32:3)
    return text


def main():
    os.makedirs(os.path.join(OUT, "s"), exist_ok=True)
    taj = get("quran/quran-tajweed")["surahs"]
    ms = get("quran/ms.basmeih")["surahs"]
    meta = get("meta")
    assert len(taj) == len(ms) == 114
    surahs = []
    for s, m in zip(taj, ms):
        n = s["number"]
        assert len(s["ayahs"]) == len(m["ayahs"])
        ayat = [[clean(a["text"]), b["text"].strip(), a["juz"], a["page"]] for a, b in zip(s["ayahs"], m["ayahs"])]
        with open(os.path.join(OUT, "s", "%03d.json" % n), "w", encoding="utf-8") as f:
            json.dump(ayat, f, ensure_ascii=False, separators=(",", ":"))
        surahs.append({"n": n, "ms": NAMA[n - 1], "ar": re.sub(r"^سُورَةُ\s*", "", s["name"]).strip(),
                       "c": len(ayat), "t": "Makkiyah" if s["revelationType"] == "Meccan" else "Madaniyah",
                       "j": s["ayahs"][0]["juz"]})
    idx = {
        "surahs": surahs,
        "juz": [[r["surah"], r["ayah"]] for r in meta["juzs"]["references"]],
        "sajdah": [[r["surah"], r["ayah"]] for r in meta["sajdas"]["references"]],
        "bismillah": clean(taj[0]["ayahs"][0]["text"]),
        "sumber": "Teks: Tanzil (quran-tajweed, api.alquran.cloud). Terjemahan: Abdullah Muhammad Basmeih.",
    }
    with open(os.path.join(OUT, "index.json"), "w", encoding="utf-8") as f:
        json.dump(idx, f, ensure_ascii=False, separators=(",", ":"))
    print("Siap:", sum(s["c"] for s in surahs), "ayat")


if __name__ == "__main__":
    sys.exit(main())
