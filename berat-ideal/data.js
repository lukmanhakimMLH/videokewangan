/* Data senaman, kardio & suara untuk Berat Ideal.
   Gambar: media/ex/<id>-0.jpg (posisi mula) & -1.jpg (posisi akhir).
   Video sendiri (pilihan): letak media/video/<id>.mp4 — app guna video tu menggantikan gambar.
   Suara: media/voice/<id>-<n>.mp3 (langkah), c-<kunci>.mp3 (arahan), n-<nombor>.mp3 (kiraan). */

// eq = alat yang diperlukan, alt = senaman ganti jika alat tiada
// rep = [arahan fasa 1, arahan fasa 2] untuk mod Ikut Saya; f = gambar mana untuk fasa 1 (0→1)
const EX = {
 squat:{n:'Barbell Squat',m:'Paha, punggung & core',eq:'barbell',alt:'goblet',rep:['turun','tolak'],
  steps:['Letak bar di atas bahu belakang, bukan di leher. Kaki selebar bahu, hujung kaki sedikit ke luar.','Tarik nafas dalam, ketatkan perut. Tolak punggung ke belakang dan bengkokkan lutut.','Turun perlahan dua saat sampai paha selari dengan lantai. Dada kekal tegak.','Tolak lantai melalui tumit untuk naik semula. Hembus nafas di atas.'],
  mist:[['Lutut masuk ke dalam','Tolak lutut ikut arah hujung kaki'],['Tumit terangkat','Berat badan di tumit dan tengah kaki'],['Belakang membongkok','Dada tegak, pandang ke depan']]},
 goblet:{n:'Goblet Squat (Dumbbell)',m:'Paha & punggung',eq:'dumbbell',alt:null,rep:['turun','tolak'],
  steps:['Pegang satu dumbbell secara menegak, rapat di dada. Kaki selebar bahu.','Ketatkan perut. Tolak punggung ke belakang dan bengkokkan lutut.','Turun perlahan sampai siku hampir sentuh lutut. Dada tegak.','Tolak melalui tumit untuk naik semula.'],
  mist:[['Dumbbell jauh dari badan','Rapatkan dumbbell ke dada'],['Lutut masuk ke dalam','Lutut ikut arah hujung kaki']]},
 legpress:{n:'Leg Press',m:'Paha & punggung',eq:'legpress',alt:'goblet',rep:['turun','tolak'],
  steps:['Duduk rapat pada kusyen. Letak kaki di tengah plat, selebar bahu.','Buka kunci keselamatan. Turunkan plat perlahan sampai lutut lebih kurang sembilan puluh darjah.','Jangan biar punggung terangkat dari kusyen.','Tolak plat melalui tumit. Jangan kunci lutut di atas.'],
  mist:[['Kunci lutut di atas','Biar lutut bengkok sedikit'],['Punggung terangkat','Kurangkan jarak turun']]},
 rdl:{n:'Romanian Deadlift',m:'Hamstring & punggung',eq:'barbell',alt:'dbrdl',rep:['turun','naik'],
  steps:['Berdiri tegak pegang bar di depan paha, kaki selebar pinggul.','Lutut bengkok sedikit dan kekal begitu sepanjang pergerakan.','Tolak punggung ke belakang, bar turun rapat dengan kaki sampai rasa regang di hamstring.','Tolak pinggul ke depan untuk berdiri semula. Picit punggung di atas.'],
  mist:[['Belakang membongkok','Belakang lurus, dada terbuka'],['Bar jauh dari kaki','Bar meluncur rapat di kaki']]},
 dbrdl:{n:'Dumbbell Romanian Deadlift',m:'Hamstring & punggung',eq:'dumbbell',alt:null,rep:['turun','naik'],
  steps:['Pegang dumbbell di depan paha, kaki selebar pinggul.','Lutut bengkok sedikit. Tolak punggung ke belakang.','Turunkan dumbbell rapat dengan kaki sampai rasa regang di hamstring.','Tolak pinggul ke depan untuk berdiri semula.'],
  mist:[['Belakang membongkok','Belakang lurus, bahu ke belakang']]},
 hipthrust:{n:'Hip Thrust',m:'Punggung (glute)',eq:'barbell',alt:'glutebridge',rep:['tolak','turun'],
  steps:['Sandar belakang atas pada bangku. Bar di atas pinggul, guna pad.','Kaki rata di lantai, selebar bahu.','Tolak pinggul ke atas sampai badan lurus dari bahu ke lutut. Picit punggung satu saat.','Turun perlahan dan ulang.'],
  mist:[['Lengkung belakang di atas','Dagu ke dada, rusuk ke bawah']]},
 glutebridge:{n:'Single Leg Glute Bridge',m:'Punggung (glute)',eq:null,alt:null,rep:['tolak','turun'],
  steps:['Baring, satu kaki rata di lantai, satu lagi lurus ke atas.','Tolak pinggul ke atas melalui tumit.','Picit punggung satu saat di atas.','Turun perlahan. Tukar kaki selepas satu set.'],
  mist:[['Pinggul senget','Pinggul kekal rata kiri dan kanan']]},
 lunge:{n:'Dumbbell Lunge',m:'Paha & punggung',eq:'dumbbell',alt:'stepup',rep:['turun','tolak'],
  steps:['Pegang dumbbell di sisi badan, berdiri tegak.','Langkah ke depan dengan langkah yang besar.','Turun sampai lutut belakang hampir sentuh lantai. Badan tegak.','Tolak kaki depan untuk kembali. Tukar kaki.'],
  mist:[['Langkah terlalu pendek','Langkah besar supaya lutut tak melepasi jari kaki terlalu jauh'],['Badan condong','Dada tegak']]},
 stepup:{n:'Dumbbell Step Up',m:'Paha & punggung',eq:'dumbbell',alt:null,rep:['naik','turun'],
  steps:['Berdiri depan bangku, pegang dumbbell di sisi.','Letak satu kaki penuh di atas bangku.','Tolak melalui tumit untuk naik, jangan lonjak dengan kaki bawah.','Turun perlahan. Tukar kaki.'],
  mist:[['Lonjak dengan kaki bawah','Biar kaki atas buat kerja']]},
 legcurl:{n:'Leg Curl',m:'Hamstring',eq:'legmachine',alt:'dbrdl',rep:['tarik','lepas'],
  steps:['Baring meniarap, pad di atas tumit, lutut di hujung bangku.','Pegang pemegang, pinggul rapat ke bangku.','Tarik tumit ke arah punggung, tahan sekejap.','Turunkan perlahan dua saat.'],
  mist:[['Pinggul terangkat','Tekan pinggul ke bangku']]},
 legext:{n:'Leg Extension',m:'Paha depan',eq:'legmachine',alt:'goblet',rep:['angkat','turun'],
  steps:['Duduk, pad di depan buku lali, lutut selari dengan paksi mesin.','Pegang pemegang di sisi.','Luruskan kaki, tahan satu saat di atas.','Turun perlahan dua saat.'],
  mist:[['Hayun berat','Gerak perlahan dan terkawal']]},
 calf:{n:'Calf Raise',m:'Betis',eq:null,alt:null,rep:['naik','turun'],
  steps:['Berdiri di hujung anak tangga atau plat, tumit tergantung.','Naik setinggi mungkin atas hujung kaki.','Tahan satu saat di atas.','Turun perlahan sampai betis rasa regang.'],
  mist:[['Lantun cepat','Tahan di atas dan di bawah']]},
 bench:{n:'Barbell Bench Press',m:'Dada, bahu & trisep',eq:'barbell',alt:'dbbench',rep:['turun','tolak'],
  steps:['Baring, mata di bawah bar. Kaki rata di lantai, bilah bahu dirapatkan.','Pegang bar sedikit lebih lebar dari bahu. Angkat dari rak.','Turunkan perlahan ke paras dada bawah, siku lebih kurang empat puluh lima darjah.','Tolak bar ke atas sampai lengan lurus. Guna spotter bila berat.'],
  mist:[['Bar lantun dari dada','Sentuh perlahan, kemudian tolak'],['Siku terkembang luas','Siku empat puluh lima darjah dari badan']]},
 dbbench:{n:'Dumbbell Bench Press',m:'Dada, bahu & trisep',eq:'dumbbell',alt:'pushup',rep:['turun','tolak'],
  steps:['Baring di bangku, dumbbell di paras dada.','Bilah bahu dirapatkan, kaki rata di lantai.','Tolak dumbbell ke atas sampai lengan lurus.','Turun perlahan ke paras dada.'],
  mist:[['Dumbbell berlaga di atas','Berhenti sebelum berlaga']]},
 pushup:{n:'Push Up',m:'Dada, bahu & trisep',eq:null,alt:null,rep:['turun','tolak'],
  steps:['Tangan sedikit lebih lebar dari bahu, badan lurus dari kepala ke tumit.','Ketatkan perut dan punggung.','Turun sampai dada hampir sentuh lantai.','Tolak naik. Pemula boleh buat atas lutut.'],
  mist:[['Pinggul jatuh','Ketatkan perut, badan lurus']]},
 incdb:{n:'Incline Dumbbell Press',m:'Dada atas',eq:'dumbbell',alt:'pushup',rep:['tolak','turun'],
  steps:['Laraskan bangku tiga puluh darjah. Duduk dengan dumbbell di paha.','Baring dan bawa dumbbell ke paras dada atas.','Tolak dumbbell ke atas sampai lengan hampir lurus.','Turun perlahan ke paras dada.'],
  mist:[['Bangku terlalu tegak','Tiga puluh hingga empat puluh lima darjah sahaja']]},
 ohp:{n:'Dumbbell Shoulder Press',m:'Bahu',eq:'dumbbell',alt:'pushup',rep:['tolak','turun'],
  steps:['Duduk tegak, belakang rapat pada bangku. Dumbbell di paras bahu.','Ketatkan perut supaya belakang tak melengkung.','Tolak dumbbell ke atas kepala sampai lengan hampir lurus.','Turun perlahan ke paras bahu.'],
  mist:[['Belakang melengkung','Ketatkan perut, guna berat lebih ringan']]},
 lateral:{n:'Lateral Raise',m:'Bahu sisi',eq:'dumbbell',alt:null,rep:['angkat','turun'],
  steps:['Berdiri tegak, dumbbell di sisi badan.','Siku bengkok sedikit.','Angkat dumbbell ke sisi sampai paras bahu.','Turun perlahan. Guna berat ringan.'],
  mist:[['Hayun badan','Kurangkan berat'],['Angkat lebih tinggi dari bahu','Berhenti di paras bahu']]},
 chestfly:{n:'Pec Deck (Butterfly)',m:'Dada',eq:'pecdeck',alt:'dbfly',rep:['rapat','buka'],
  steps:['Duduk, belakang rapat pada pad. Pemegang di paras dada.','Siku bengkok sedikit.','Rapatkan tangan di depan dada, picit dada sekejap.','Buka perlahan sampai rasa regang di dada.'],
  mist:[['Bahu ke depan','Dada terbuka, bahu ke belakang']]},
 dbfly:{n:'Dumbbell Fly',m:'Dada',eq:'dumbbell',alt:null,rep:['buka','rapat'],
  steps:['Baring di bangku, dumbbell di atas dada.','Siku bengkok sedikit dan kekal.','Buka tangan perlahan ke sisi sampai rasa regang di dada.','Rapatkan semula di atas dada.'],
  mist:[['Turun terlalu dalam','Berhenti bila rasa regang']]},
 pushdown:{n:'Tricep Pushdown',m:'Trisep',eq:'cable',alt:'ohtri',rep:['tolak','naik'],
  steps:['Berdiri depan mesin cable, pegang bar atau tali.','Siku rapat di sisi badan.','Tolak ke bawah sampai lengan lurus.','Naik perlahan, siku tak bergerak.'],
  mist:[['Siku bergerak','Kunci siku di sisi badan']]},
 ohtri:{n:'Overhead Tricep Extension',m:'Trisep',eq:'dumbbell',alt:null,rep:['turun','tolak'],
  steps:['Pegang satu dumbbell dengan dua tangan di atas kepala.','Siku menghala ke depan, rapat ke kepala.','Turunkan dumbbell ke belakang kepala perlahan.','Luruskan lengan semula.'],
  mist:[['Siku terkembang','Siku rapat ke kepala']]},
 latpd:{n:'Lat Pulldown',m:'Belakang',eq:'latpd',alt:'pullup',rep:['tarik','lepas'],
  steps:['Duduk, paha di bawah pad. Pegang bar lebih lebar dari bahu.','Dada ke depan, bahu ke bawah.','Tarik bar ke dada atas, picit belakang.','Lepaskan perlahan sampai lengan lurus.'],
  mist:[['Hayun badan ke belakang','Badan tegak sedikit condong'],['Tarik ke belakang leher','Tarik ke dada']]},
 pullup:{n:'Pull Up (bantuan band)',m:'Belakang & bisep',eq:'pullbar',alt:'bentrow',rep:['tarik','turun'],
  steps:['Ikat band pada bar, letak lutut atau kaki dalam band.','Pegang bar lebih lebar dari bahu.','Tarik badan sampai dagu melepasi bar.','Turun perlahan sampai lengan lurus.'],
  mist:[['Separuh pergerakan','Turun sampai lengan lurus']]},
 row:{n:'Seated Cable Row',m:'Belakang',eq:'cable',alt:'bentrow',rep:['tarik','lepas'],
  steps:['Duduk, kaki pada plat, lutut bengkok sedikit.','Badan tegak, pegang pemegang.','Tarik ke perut, picit bilah bahu bersama.','Lepaskan perlahan, badan tak condong ke depan.'],
  mist:[['Hayun badan','Badan tegak, hanya lengan bergerak']]},
 dbrow:{n:'One Arm Dumbbell Row',m:'Belakang',eq:'dumbbell',alt:null,rep:['tarik','turun'],
  steps:['Satu tangan dan satu lutut di atas bangku, belakang rata.','Pegang dumbbell dengan tangan satu lagi.','Tarik dumbbell ke pinggang, siku rapat ke badan.','Turun perlahan. Tukar sisi.'],
  mist:[['Badan berpusing','Belakang rata dan stabil']]},
 bentrow:{n:'Bent Over Dumbbell Row',m:'Belakang',eq:'dumbbell',alt:null,rep:['tarik','turun'],
  steps:['Pegang dumbbell, bengkok di pinggul sampai badan hampir selari lantai.','Belakang lurus, lutut bengkok sedikit.','Tarik dumbbell ke pinggang.','Turun perlahan.'],
  mist:[['Belakang membongkok','Dada terbuka, belakang lurus']]},
 facepull:{n:'Face Pull',m:'Bahu belakang & postur',eq:'cable',alt:'revfly',rep:['tarik','lepas'],
  steps:['Pasang tali cable di paras muka.','Pegang tali, ibu jari menghala ke belakang.','Tarik ke arah dahi, siku tinggi.','Lepaskan perlahan.'],
  mist:[['Siku rendah','Siku setinggi bahu']]},
 revfly:{n:'Reverse Fly',m:'Bahu belakang',eq:'dumbbell',alt:null,rep:['angkat','turun'],
  steps:['Bengkok di pinggul, pegang dumbbell ringan.','Siku bengkok sedikit.','Angkat dumbbell ke sisi, picit bilah bahu.','Turun perlahan.'],
  mist:[['Guna berat terlalu berat','Pilih berat ringan']]},
 curl:{n:'Dumbbell Bicep Curl',m:'Bisep',eq:'dumbbell',alt:null,rep:['angkat','turun'],
  steps:['Berdiri tegak, dumbbell di sisi, tapak tangan menghadap ke depan.','Siku rapat di sisi badan.','Angkat dumbbell ke arah bahu, picit bisep.','Turun perlahan dua saat.'],
  mist:[['Hayun badan','Kurangkan berat'],['Siku ke depan','Kunci siku di sisi']]},
 plank:{n:'Plank',m:'Core',eq:null,alt:null,timed:true,
  steps:['Lengan bawah di lantai, siku di bawah bahu.','Badan lurus dari kepala ke tumit.','Ketatkan perut dan punggung. Bernafas seperti biasa.','Tahan sehingga masa tamat.'],
  mist:[['Pinggul terlalu tinggi atau jatuh','Badan lurus macam papan']]},
 kneeraise:{n:'Hanging Knee Raise',m:'Perut bawah',eq:'pullbar',alt:'legraise',rep:['angkat','turun'],
  steps:['Gantung pada bar, lengan lurus.','Ketatkan perut, jangan hayun.','Angkat lutut ke arah dada.','Turun perlahan.'],
  mist:[['Hayun badan','Gerak perlahan dan terkawal']]},
 legraise:{n:'Lying Leg Raise',m:'Perut bawah',eq:null,alt:null,rep:['angkat','turun'],
  steps:['Baring di bangku atau lantai, pegang tepi bangku.','Kaki lurus, belakang bawah rapat ke lantai.','Angkat kaki sampai menegak.','Turun perlahan tanpa sentuh lantai.'],
  mist:[['Belakang bawah terangkat','Tekan belakang bawah ke lantai']]}
};

const EQUIP = {
 barbell:'🏋️ Barbell & rak',dumbbell:'💪 Dumbbell & bangku',legpress:'🦵 Leg press',latpd:'⬇️ Lat pulldown',cable:'🔗 Cable machine',
 legmachine:'🦿 Leg curl / extension',pecdeck:'🦋 Pec deck',pullbar:'🔩 Bar pull-up',
 tread:'🏃 Treadmill',bike:'🚴 Basikal statik',elliptical:'⛷️ Elliptical',rower:'🚣 Rowing machine',stair:'🪜 Stair climber'
};

// Kardio: setiap fasa [label, minit, tetapan, suara, gambar]
const CARDIO = {
 tread:{n:'Treadmill',eq:'tread',img:'treadwalk',progs:[
  {id:'incline',n:'Jalan incline',lv:'Pemula · bakar lemak, mesra lutut',kcalMin:8,
   ph:[['Pemanasan',3,'5 km/j · incline 0%','c-pemanasan','treadwalk'],['Jalan incline',24,'5 km/j · incline 10–12%','c-incline','treadwalk'],['Penyejukan',3,'4.5 km/j · incline 0%','c-sejuk','treadwalk']],
   how:['Klip keselamatan pada baju sebelum mula.','Lepaskan tangan dari pemegang. Kalau terpaksa pegang, kurangkan incline.','Langkah pendek dan konsisten, badan tegak.']},
  {id:'interval',n:'Interval lari',lv:'Sederhana · bakar kalori tinggi',kcalMin:10,
   ph:[['Pemanasan',5,'5 km/j','c-pemanasan','treadwalk'],...Array.from({length:8},()=>[['Lari',0.5,'9–10 km/j','c-lari','treadrun'],['Jalan',1.5,'5.5 km/j','c-jalan','treadwalk']]).flat(),['Penyejukan',4,'4.5 km/j','c-sejuk','treadwalk']],
   how:['Naikkan kelajuan beberapa saat sebelum fasa lari.','Kaki mendarat di bawah badan, bukan jauh di depan.','Kalau pening atau sesak dada, berhenti segera.']},
  {id:'pulih',n:'Jalan pemulihan',lv:'Hari rehat aktif',kcalMin:5,
   ph:[['Jalan santai',20,'5.5 km/j · incline 3%','c-jalan','treadwalk']],how:['Kelajuan yang masih boleh bercakap dengan selesa.']}]},
 bike:{n:'Basikal statik',eq:'bike',img:'bike',progs:[
  {id:'steady',n:'Kayuh sederhana',lv:'Mesra lutut',kcalMin:7,ph:[['Pemanasan',3,'Rintangan rendah','c-pemanasan','bike'],['Kayuh',20,'Rintangan sederhana · 80 RPM','c-kayuh','bike'],['Penyejukan',2,'Rintangan rendah','c-sejuk','bike']],
   how:['Laraskan tempat duduk: lutut bengkok sedikit bila pedal paling bawah.','Badan tegak, jangan bergantung pada pemegang.']},
  {id:'hiit',n:'Interval basikal',lv:'Sederhana',kcalMin:10,ph:[['Pemanasan',4,'Rintangan rendah','c-pemanasan','bike'],...Array.from({length:8},()=>[['Laju',0.5,'Rintangan tinggi · kayuh laju','c-laju','bike'],['Santai',1.5,'Rintangan rendah','c-santai','bike']]).flat(),['Penyejukan',3,'Rintangan rendah','c-sejuk','bike']],
   how:['Fasa laju: kayuh sekuat mampu tapi kekal terkawal.']}]},
 elliptical:{n:'Elliptical',eq:'elliptical',img:'elliptical',progs:[
  {id:'steady',n:'Elliptical sederhana',lv:'Impak rendah, seluruh badan',kcalMin:8,ph:[['Pemanasan',3,'Rintangan rendah','c-pemanasan','elliptical'],['Elliptical',20,'Rintangan sederhana','c-teruskan','elliptical'],['Penyejukan',2,'Rintangan rendah','c-sejuk','elliptical']],
   how:['Tolak dan tarik pemegang untuk guna tangan juga.','Tumit kekal di pedal.']}]},
 rower:{n:'Rowing machine',eq:'rower',img:'rower',progs:[
  {id:'steady',n:'Mendayung sederhana',lv:'Kardio + belakang',kcalMin:8,ph:[['Pemanasan',3,'Perlahan · 20 kayuhan/min','c-pemanasan','rower'],['Mendayung',15,'24–26 kayuhan/min','c-dayung','rower'],['Penyejukan',2,'Perlahan','c-sejuk','rower']],
   how:['Urutan: tolak kaki dahulu, kemudian badan ke belakang, akhir sekali tarik tangan.','Kembali: tangan, badan, kemudian lutut.']}]},
 stair:{n:'Stair climber',eq:'stair',img:'stair',progs:[
  {id:'steady',n:'Panjat tangga',lv:'Bakar kalori tinggi',kcalMin:9,ph:[['Pemanasan',3,'Tahap 3','c-pemanasan','stair'],['Panjat',15,'Tahap 5–7','c-teruskan','stair'],['Penyejukan',2,'Tahap 3','c-sejuk','stair']],
   how:['Jangan bergantung pada pemegang, sentuh ringan sahaja.','Seluruh tapak kaki di atas anak tangga.']}]}
};

// Arahan suara umum
const CUES = {
 turun:'Turun perlahan',tolak:'Tolak',naik:'Naik',tarik:'Tarik',lepas:'Lepas perlahan',angkat:'Angkat',rapat:'Rapatkan',buka:'Buka perlahan',
 tahan:'Tahan',bagus:'Bagus, teruskan',satulagi:'Satu lagi',duaLagi:'Dua lagi',
 mula:'Tiga, dua, satu, mula',setsiap:'Set siap. Rehat sekarang.',sepuluh:'Sepuluh saat lagi',setnext:'Mula set seterusnya',
 sesisiap:'Sesi selesai. Tahniah! Jangan lupa makan protein.',separuh:'Separuh masa. Teruskan',
 pemanasan:'Pemanasan. Mula perlahan-lahan.',incline:'Naikkan incline. Lepaskan tangan dari pemegang.',lari:'Lari sekarang',jalan:'Jalan. Tarik nafas dalam-dalam.',
 sejuk:'Penyejukan. Perlahankan kelajuan.',kayuh:'Kayuh dengan rentak sekata',laju:'Laju sekarang. Kayuh sekuat mampu',santai:'Santai. Pulihkan nafas.',
 teruskan:'Kekalkan rentak',dayung:'Tolak kaki, kemudian tarik',seminit:'Satu minit lagi',kardiosiap:'Kardio selesai. Syabas!',
 tutorial:'Mari belajar cara yang betul.'
};
const NUMS = ['Satu','Dua','Tiga','Empat','Lima','Enam','Tujuh','Lapan','Sembilan','Sepuluh','Sebelas','Dua belas','Tiga belas','Empat belas','Lima belas','Enam belas','Tujuh belas','Lapan belas','Sembilan belas','Dua puluh'];

const VIDEOS = {}; // cth: { squat: true } bila media/video/squat.mp4 ditambah

if (typeof module !== 'undefined') module.exports = { EX, CUES, NUMS, CARDIO };
