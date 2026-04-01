export const aiResponses = {
  "bosh og'ri": "Bosh og'rig'ining asosiy sabablari:\n\n1. **Stress va charchash** — eng keng tarqalgan sabab\n2. **Qon bosimi o'zgarishi** — yuqori yoki past bosim\n3. **Ko'z zoriqishi** — uzoq vaqt ekranga qarash\n4. **Migren** — bir tomonlama kuchli og'riq\n5. **Suyuqlik yetishmasligi** — kam suv ichish\n\n**Tavsiyalar:**\n- Kuniga kamida 2 litr suv iching\n- Har 45 daqiqada ekrandan ko'z uzing\n- Muntazam uxlang (7-8 soat)\n- Stress boshqarish mashqlarini bajaring\n\n⚠️ Agar og'riq 3 kundan oshsa yoki juda kuchli bo'lsa, **nevrologga** murojaat qiling.",

  "isitma": "Isitma haqida muhim ma'lumotlar:\n\n**Bolalarda isitma (38°C dan yuqori):**\n- Paracetamol yoki Ibuprofen (yosh va vazniga qarab doza)\n- Ko'p suyuqlik berish\n- Yengil kiyintirish\n- Xona haroratini 20-22°C da saqlash\n\n**Qachon shifokorga murojaat qilish kerak:**\n- 3 kundan ortiq davom etsa\n- 39.5°C dan oshsa\n- Bola 3 oydan kichik bo'lsa\n- Talvasa (sudoroga) bo'lsa\n- Tana toshmasi paydo bo'lsa\n\n⚠️ O'z-o'zidan davolashdan saqlaning. **Pediatrga** murojaat qilishni tavsiya qilaman.",

  "immunitet": "Immunitetni mustahkamlash bo'yicha tavsiyalar:\n\n**Ovqatlanish:**\n- Vitamin C — sitrus mevalari, kivi, bolgar qalampiri\n- Vitamin D — quyosh nuri, baliq, tuxum\n- Sink — yong'oq, urug'lar, go'sht\n- Probiotiklar — qatiq, kefir\n\n**Turmush tarzi:**\n- Kuniga 30 daqiqa jismoniy mashq\n- 7-8 soat sifatli uyqu\n- Stressni kamaytirish\n- Chekish va spirtli ichimliklardan voz kechish\n\n**Tabiiy kuchaytirgichlar:**\n- Asal + limon + zanjabil choy\n- Sarimsoq (har kuni 1-2 bo'lak)\n- Echinacea preparatlari\n\n✅ Muntazam tibbiy ko'rik ham muhim — yiliga kamida 1 marta.",

  "uyqu": "Uyqu sifatini yaxshilash uchun tavsiyalar:\n\n**Uyqu gigiyenasi:**\n- Har kuni bir xil vaqtda yoting va turing\n- Uxlashdan 2 soat oldin ekranlarni o'chiring\n- Xona qorong'i, salqin (18-20°C) va jim bo'lsin\n- Uxlash oldidan issiq vannaga tushing\n\n**Nima qilmaslik kerak:**\n- Kechqurun kofe va energetik ichimliklar ichmang\n- Kech tunda og'ir ovqat yemang\n- Yotoqda telefon ishlatmang\n- Kunduzi 30 daqiqadan ortiq uxlamang\n\n**Yordam beradigan narsalar:**\n- Lavanda hidi\n- Meditatsiya va nafas mashqlari\n- Olma choy, valeriana\n\n⚠️ 2 haftadan ortiq uyqusizlik bo'lsa, **nevrologga** murojaat qiling.",

  "yurak": "Yurak sog'lig'i haqida:\n\n**Xavf belgilari:**\n- Ko'krak sohasida og'riq yoki siqilish\n- Nafas qisilishi\n- Yurak urishi tezlashishi yoki sekinlashishi\n- Oyoqlar shishishi\n- Tez charchash\n\n**Profilaktika:**\n- Kuniga 30 daqiqa piyoda yuring\n- Tuz iste'molini kamaytiring (kuniga 5g)\n- Mevalar va sabzavotlar ko'proq yeyish\n- Vaznni nazoratda saqlash\n- Qon bosimini muntazam tekshirish\n\n⚠️ Ko'krak og'rig'i bo'lsa — **darhol tez yordam chaqiring!** Kardiologga murojaat qilishni tavsiya qilaman.",

  "allergiya": "Allergiya haqida ma'lumot:\n\n**Keng tarqalgan turlar:**\n- Mavsumiy (gul changi)\n- Oziq-ovqat allergiyasi\n- Dori preparatlariga\n- Hayvon juniga\n- Chang va mog'orga\n\n**Alomatlar:**\n- Burun bitishi, aksa\n- Ko'z qichishi va yoshlanishi\n- Teri toshmasi, qichishish\n- Nafas qisilishi (og'ir hollarda)\n\n**Birinchi yordam:**\n- Allergenden uzoqlashing\n- Antigistamin dorilari (Loratadin, Setirizin)\n- Burun tomchilari\n\n⚠️ Anafilaktik shok belgilari bo'lsa (nafas qisilishi, shish) — **darhol tez yordam!**",

  "default": "Rahmat savolingiz uchun! Men sizga umumiy tibbiy ma'lumot bera olaman.\n\n**Men yordam bera oladigan mavzular:**\n- Alomatlar tahlili\n- Sog'lom turmush tarzi\n- Oziqlanish maslahatlari\n- Birinchi tibbiy yordam\n- Kasalliklar haqida ma'lumot\n- Shifokorga qachon murojaat qilish\n\nSavolingizni batafsilroq yozing, men imkonim boricha yordam beraman.\n\n⚠️ Eslatma: Men sun'iy intellektman va javoblarim shifokor maslahatini almashtirmaydi."
};

export function getAIResponse(text) {
  const lower = text.toLowerCase();
  if (lower.includes('bosh') && (lower.includes("og'ri") || lower.includes("og'rig"))) return aiResponses["bosh og'ri"];
  if (lower.includes('isitma') || lower.includes('harorat') || lower.includes('temperatura')) return aiResponses["isitma"];
  if (lower.includes('immunitet') || lower.includes('vitamin') || lower.includes('kuchaytir')) return aiResponses["immunitet"];
  if (lower.includes('uyqu') || lower.includes('uxla') || lower.includes('insomn')) return aiResponses["uyqu"];
  if (lower.includes('yurak') || lower.includes('kardio') || lower.includes("ko'krak")) return aiResponses["yurak"];
  if (lower.includes('allergiya') || lower.includes('qichish') || lower.includes('toshma')) return aiResponses["allergiya"];
  if (lower.includes('salom') || lower.includes('hello') || lower.includes('hey')) return "Salom! \ud83d\udc4b Men MedExpert AI tibbiy yordamchiman. Sog'lig'ingiz haqida istalgan savolni bering — yordam berishga tayyorman!";
  if (lower.includes('rahmat') || lower.includes('raxmat')) return "Arzimaydi! \ud83d\ude0a Sog'lig'ingiz haqida boshqa savolingiz bo'lsa, bemalol so'rang. Sog'lom bo'ling!";
  return aiResponses["default"];
}

export const specMap = [
  { keys: ['nevrologga', 'nevrolog'], spec: 'Nevrolog' },
  { keys: ['kardiologga', 'kardiolog', 'kardio'], spec: 'Kardiolog' },
  { keys: ['pediatrga', 'pediatr'], spec: 'Pediatr' },
  { keys: ['dermatologga', 'dermatolog'], spec: 'Dermatolog' },
  { keys: ['terapevtga', 'terapevt'], spec: 'Terapevt' },
  { keys: ['lor', 'otorinolaringolog'], spec: 'Otorinolaringolog' }
];
