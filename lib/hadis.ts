// Kumpulan hadis sahih riwayat Bukhari dan/atau Muslim bertema sosial kemasyarakatan.
// Penomoran: Shahih al-Bukhari (Fath al-Bari) & Shahih Muslim (Muhammad Fuad Abdul Baqi).
export type Hadis = { tema: string; arab: string; arti: string; perawi: string; sumber: string };

export const HADIS: Hadis[] = [
  {
    tema: "Persaudaraan",
    arab: "لَا يُؤْمِنُ أَحَدُكُمْ حَتَّى يُحِبَّ لِأَخِيهِ مَا يُحِبُّ لِنَفْسِهِ",
    arti: "Tidak sempurna iman salah seorang di antara kalian sampai ia mencintai untuk saudaranya apa yang ia cintai untuk dirinya sendiri.",
    perawi: "Anas bin Malik",
    sumber: "HR. Bukhari no. 13 dan Muslim no. 45",
  },
  {
    tema: "Tetangga & Tamu",
    arab: "مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ جَارَهُ، وَمَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيُكْرِمْ ضَيْفَهُ",
    arti: "Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia berkata baik atau diam. Barang siapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tetangganya. Dan barang siapa beriman kepada Allah dan hari akhir, hendaklah ia memuliakan tamunya.",
    perawi: "Abu Hurairah",
    sumber: "HR. Bukhari no. 6018 dan Muslim no. 47",
  },
  {
    tema: "Menjaga Lisan & Tangan",
    arab: "الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ",
    arti: "Seorang muslim adalah orang yang kaum muslimin lainnya selamat dari gangguan lisan dan tangannya.",
    perawi: "Abdullah bin 'Amr",
    sumber: "HR. Bukhari no. 10 dan Muslim no. 40",
  },
  {
    tema: "Kepedulian Sesama",
    arab: "مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ وَتَعَاطُفِهِمْ مَثَلُ الْجَسَدِ، إِذَا اشْتَكَى مِنْهُ عُضْوٌ تَدَاعَى لَهُ سَائِرُ الْجَسَدِ بِالسَّهَرِ وَالْحُمَّى",
    arti: "Perumpamaan orang-orang beriman dalam hal saling mencintai, saling menyayangi, dan saling berempati adalah seperti satu tubuh. Apabila satu anggota tubuh sakit, seluruh tubuh ikut merasakannya dengan tidak bisa tidur dan demam.",
    perawi: "An-Nu'man bin Basyir",
    sumber: "HR. Muslim no. 2586 (makna serupa HR. Bukhari no. 6011)",
  },
  {
    tema: "Gotong Royong",
    arab: "الْمُؤْمِنُ لِلْمُؤْمِنِ كَالْبُنْيَانِ يَشُدُّ بَعْضُهُ بَعْضًا",
    arti: "Seorang mukmin bagi mukmin lainnya bagaikan sebuah bangunan, yang bagian-bagiannya saling menguatkan satu sama lain.",
    perawi: "Abu Musa al-Asy'ari",
    sumber: "HR. Bukhari no. 481 dan Muslim no. 2585",
  },
  {
    tema: "Menolong Sesama",
    arab: "الْمُسْلِمُ أَخُو الْمُسْلِمِ، لَا يَظْلِمُهُ وَلَا يُسْلِمُهُ، وَمَنْ كَانَ فِي حَاجَةِ أَخِيهِ كَانَ اللَّهُ فِي حَاجَتِهِ، وَمَنْ فَرَّجَ عَنْ مُسْلِمٍ كُرْبَةً فَرَّجَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرُبَاتِ يَوْمِ الْقِيَامَةِ، وَمَنْ سَتَرَ مُسْلِمًا سَتَرَهُ اللَّهُ يَوْمَ الْقِيَامَةِ",
    arti: "Seorang muslim adalah saudara bagi muslim lainnya; ia tidak menzaliminya dan tidak membiarkannya (dalam bahaya). Barang siapa membantu keperluan saudaranya, Allah akan membantu keperluannya. Barang siapa melapangkan satu kesusahan seorang muslim, Allah akan melapangkan darinya satu kesusahan di hari kiamat. Dan barang siapa menutupi (aib) seorang muslim, Allah akan menutupi (aibnya) di hari kiamat.",
    perawi: "Abdullah bin Umar",
    sumber: "HR. Bukhari no. 2442 dan Muslim no. 2580",
  },
  {
    tema: "Hak Tetangga",
    arab: "مَا زَالَ جِبْرِيلُ يُوصِينِي بِالْجَارِ حَتَّى ظَنَنْتُ أَنَّهُ سَيُوَرِّثُهُ",
    arti: "Jibril senantiasa berwasiat kepadaku tentang (berbuat baik kepada) tetangga, sampai-sampai aku mengira bahwa ia akan menjadikan tetangga sebagai ahli waris.",
    perawi: "Aisyah & Ibnu Umar",
    sumber: "HR. Bukhari no. 6014 dan Muslim no. 2624",
  },
  {
    tema: "Kasih Sayang",
    arab: "مَنْ لَا يَرْحَمُ لَا يُرْحَمُ",
    arti: "Barang siapa tidak menyayangi, ia tidak akan disayangi.",
    perawi: "Abu Hurairah",
    sumber: "HR. Bukhari no. 5997 dan Muslim no. 2318",
  },
  {
    tema: "Peduli Kaum Lemah",
    arab: "السَّاعِي عَلَى الْأَرْمَلَةِ وَالْمِسْكِينِ كَالْمُجَاهِدِ فِي سَبِيلِ اللَّهِ",
    arti: "Orang yang berusaha menanggung (kebutuhan) para janda dan orang miskin seperti orang yang berjihad di jalan Allah.",
    perawi: "Abu Hurairah",
    sumber: "HR. Bukhari no. 5353 dan Muslim no. 2982",
  },
  {
    tema: "Menahan Amarah",
    arab: "لَيْسَ الشَّدِيدُ بِالصُّرَعَةِ، إِنَّمَا الشَّدِيدُ الَّذِي يَمْلِكُ نَفْسَهُ عِنْدَ الْغَضَبِ",
    arti: "Orang yang kuat bukanlah yang pandai bergulat, tetapi orang yang kuat adalah yang mampu mengendalikan dirinya ketika marah.",
    perawi: "Abu Hurairah",
    sumber: "HR. Bukhari no. 6114 dan Muslim no. 2609",
  },
  {
    tema: "Silaturahmi",
    arab: "مَنْ أَحَبَّ أَنْ يُبْسَطَ لَهُ فِي رِزْقِهِ، وَيُنْسَأَ لَهُ فِي أَثَرِهِ، فَلْيَصِلْ رَحِمَهُ",
    arti: "Barang siapa ingin dilapangkan rezekinya dan dipanjangkan umurnya, hendaklah ia menyambung tali silaturahmi.",
    perawi: "Anas bin Malik",
    sumber: "HR. Bukhari no. 5986 dan Muslim no. 2557",
  },
  {
    tema: "Hak Sesama Muslim",
    arab: "حَقُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ خَمْسٌ: رَدُّ السَّلَامِ، وَعِيَادَةُ الْمَرِيضِ، وَاتِّبَاعُ الْجَنَائِزِ، وَإِجَابَةُ الدَّعْوَةِ، وَتَشْمِيتُ الْعَاطِسِ",
    arti: "Hak seorang muslim atas muslim lainnya ada lima: menjawab salam, menjenguk yang sakit, mengantar jenazah, memenuhi undangan, dan mendoakan orang yang bersin.",
    perawi: "Abu Hurairah",
    sumber: "HR. Bukhari no. 1240 dan Muslim no. 2162",
  },
  {
    tema: "Menjaga Ukhuwah",
    arab: "لَا تَبَاغَضُوا، وَلَا تَحَاسَدُوا، وَلَا تَدَابَرُوا، وَكُونُوا عِبَادَ اللَّهِ إِخْوَانًا، وَلَا يَحِلُّ لِمُسْلِمٍ أَنْ يَهْجُرَ أَخَاهُ فَوْقَ ثَلَاثِ لَيَالٍ",
    arti: "Janganlah kalian saling membenci, saling mendengki, dan saling membelakangi. Jadilah kalian hamba-hamba Allah yang bersaudara. Tidak halal bagi seorang muslim mendiamkan saudaranya lebih dari tiga malam.",
    perawi: "Anas bin Malik",
    sumber: "HR. Bukhari no. 6065 dan Muslim no. 2559",
  },
  {
    tema: "Sedekah",
    arab: "اتَّقُوا النَّارَ وَلَوْ بِشِقِّ تَمْرَةٍ، فَمَنْ لَمْ يَجِدْ فَبِكَلِمَةٍ طَيِّبَةٍ",
    arti: "Jagalah diri kalian dari api neraka walaupun hanya dengan (bersedekah) separuh kurma. Barang siapa tidak mendapatkannya, maka dengan kata-kata yang baik.",
    perawi: "'Adi bin Hatim",
    sumber: "HR. Bukhari no. 6023 dan Muslim no. 1016",
  },
  {
    tema: "Kebaikan",
    arab: "كُلُّ مَعْرُوفٍ صَدَقَةٌ",
    arti: "Setiap kebaikan adalah sedekah.",
    perawi: "Jabir bin Abdillah & Hudzaifah",
    sumber: "HR. Bukhari no. 6021 dan Muslim no. 1005",
  },
  {
    tema: "Wajah Ramah",
    arab: "لَا تَحْقِرَنَّ مِنَ الْمَعْرُوفِ شَيْئًا، وَلَوْ أَنْ تَلْقَى أَخَاكَ بِوَجْهٍ طَلْقٍ",
    arti: "Janganlah engkau meremehkan kebaikan sedikit pun, walaupun hanya dengan menjumpai saudaramu dengan wajah yang berseri-seri.",
    perawi: "Abu Dzar",
    sumber: "HR. Muslim no. 2626",
  },
  {
    tema: "Menebar Salam",
    arab: "لَا تَدْخُلُونَ الْجَنَّةَ حَتَّى تُؤْمِنُوا، وَلَا تُؤْمِنُوا حَتَّى تَحَابُّوا، أَوَلَا أَدُلُّكُمْ عَلَى شَيْءٍ إِذَا فَعَلْتُمُوهُ تَحَابَبْتُمْ؟ أَفْشُوا السَّلَامَ بَيْنَكُمْ",
    arti: "Kalian tidak akan masuk surga hingga kalian beriman, dan kalian tidak beriman (dengan sempurna) hingga kalian saling mencintai. Maukah aku tunjukkan sesuatu yang jika kalian lakukan, kalian akan saling mencintai? Sebarkanlah salam di antara kalian.",
    perawi: "Abu Hurairah",
    sumber: "HR. Muslim no. 54",
  },
  {
    tema: "Berprasangka Baik",
    arab: "إِيَّاكُمْ وَالظَّنَّ، فَإِنَّ الظَّنَّ أَكْذَبُ الْحَدِيثِ، وَلَا تَحَسَّسُوا، وَلَا تَجَسَّسُوا",
    arti: "Jauhilah prasangka, karena prasangka adalah sedusta-dusta perkataan. Janganlah kalian mencari-cari kesalahan dan janganlah kalian memata-matai.",
    perawi: "Abu Hurairah",
    sumber: "HR. Bukhari no. 6066 dan Muslim no. 2563",
  },
  {
    tema: "Gemar Memberi",
    arab: "الْيَدُ الْعُلْيَا خَيْرٌ مِنَ الْيَدِ السُّفْلَى",
    arti: "Tangan di atas (yang memberi) lebih baik daripada tangan di bawah (yang meminta).",
    perawi: "Abdullah bin Umar",
    sumber: "HR. Bukhari no. 1429 dan Muslim no. 1033",
  },
  {
    tema: "Larangan Berbuat Zalim",
    arab: "الظُّلْمُ ظُلُمَاتٌ يَوْمَ الْقِيَامَةِ",
    arti: "Kezaliman itu adalah kegelapan-kegelapan pada hari kiamat.",
    perawi: "Abdullah bin Umar",
    sumber: "HR. Bukhari no. 2447 dan Muslim no. 2579",
  },
  {
    tema: "Kemudahan Bagi Sesama",
    arab: "مَنْ نَفَّسَ عَنْ مُؤْمِنٍ كُرْبَةً مِنْ كُرَبِ الدُّنْيَا، نَفَّسَ اللَّهُ عَنْهُ كُرْبَةً مِنْ كُرَبِ يَوْمِ الْقِيَامَةِ، وَمَنْ يَسَّرَ عَلَى مُعْسِرٍ، يَسَّرَ اللَّهُ عَلَيْهِ فِي الدُّنْيَا وَالْآخِرَةِ، وَاللَّهُ فِي عَوْنِ الْعَبْدِ مَا كَانَ الْعَبْدُ فِي عَوْنِ أَخِيهِ",
    arti: "Barang siapa melapangkan satu kesusahan dunia dari seorang mukmin, Allah akan melapangkan darinya satu kesusahan di hari kiamat. Barang siapa memudahkan orang yang kesulitan, Allah akan memudahkannya di dunia dan akhirat. Allah senantiasa menolong seorang hamba selama hamba itu menolong saudaranya.",
    perawi: "Abu Hurairah",
    sumber: "HR. Muslim no. 2699",
  },
  {
    tema: "Amar Makruf",
    arab: "مَنْ رَأَى مِنْكُمْ مُنْكَرًا فَلْيُغَيِّرْهُ بِيَدِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِلِسَانِهِ، فَإِنْ لَمْ يَسْتَطِعْ فَبِقَلْبِهِ، وَذَلِكَ أَضْعَفُ الْإِيمَانِ",
    arti: "Barang siapa di antara kalian melihat kemungkaran, hendaklah ia mengubahnya dengan tangannya. Jika tidak mampu, maka dengan lisannya. Jika tidak mampu, maka dengan hatinya, dan itulah selemah-lemah iman.",
    perawi: "Abu Sa'id al-Khudri",
    sumber: "HR. Muslim no. 49",
  },
];

/** Indeks hadis untuk tanggal tertentu (WIB), acak tapi tetap sepanjang hari. */
export function indeksHarian(d: Date = new Date()): number {
  const s = d.toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" }); // YYYY-MM-DD
  let h = 2166136261;
  for (const c of s) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return (h >>> 0) % HADIS.length;
}
