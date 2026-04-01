const medicinesData = [
  {
    id: 1, image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=400&h=400&fit=crop', price: 12000, manufacturer: 'PharmStandard',
    uz: { name: 'Paracetamol', category: "Og'riq qoldiruvchi", ingredient: 'Paracetamol 500mg', description: "Og'riq va isitmani pasaytirish uchun ishlatiladi. Bosh og'rig'i, tish og'rig'i, mushak og'rig'ida samarali.", usage: "Kattalar uchun 1-2 tabletka kuniga 3-4 marta. Ovqatdan keyin qabul qilish tavsiya etiladi.", sideEffects: "Kam hollarda allergik reaktsiya, jigar funksiyasining buzilishi." },
    ru: { name: 'Парацетамол', category: 'Обезболивающее', ingredient: 'Парацетамол 500мг', description: 'Применяется для снижения боли и температуры. Эффективен при головной, зубной и мышечной боли.', usage: 'Взрослым 1-2 таблетки 3-4 раза в день. Принимать после еды.', sideEffects: 'В редких случаях аллергическая реакция, нарушение функции печени.' },
    en: { name: 'Paracetamol', category: 'Pain Relief', ingredient: 'Paracetamol 500mg', description: 'Used to reduce pain and fever. Effective for headache, toothache, and muscle pain.', usage: 'Adults: 1-2 tablets 3-4 times daily. Take after meals.', sideEffects: 'Rarely allergic reactions, liver dysfunction.' },
  },
  {
    id: 2, image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=400&fit=crop', price: 18000, manufacturer: 'Boots Healthcare',
    uz: { name: 'Ibuprofen', category: "Og'riq qoldiruvchi", ingredient: 'Ibuprofen 400mg', description: "Yallig'lanishga qarshi, og'riq qoldiruvchi va isitmani tushiruvchi dori. Artrit, bosh og'rig'i va oyoq-qo'l og'rig'ida ishlatiladi.", usage: "1 tabletka kuniga 2-3 marta ovqatdan keyin. Maksimal doza kuniga 1200mg.", sideEffects: "Oshqozon og'rig'i, ko'ngil aynishi, bosh aylanishi." },
    ru: { name: 'Ибупрофен', category: 'Обезболивающее', ingredient: 'Ибупрофен 400мг', description: 'Противовоспалительное, обезболивающее и жаропонижающее средство. Применяется при артрите, головной боли.', usage: '1 таблетка 2-3 раза в день после еды. Макс. доза 1200мг/сут.', sideEffects: 'Боль в желудке, тошнота, головокружение.' },
    en: { name: 'Ibuprofen', category: 'Pain Relief', ingredient: 'Ibuprofen 400mg', description: 'Anti-inflammatory, pain reliever and fever reducer. Used for arthritis, headache and body pain.', usage: '1 tablet 2-3 times daily after meals. Max dose 1200mg/day.', sideEffects: 'Stomach pain, nausea, dizziness.' },
  },
  {
    id: 3, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=400&fit=crop', price: 35000, manufacturer: 'GlaxoSmithKline',
    uz: { name: 'Amoksitsillin', category: 'Antibiotik', ingredient: 'Amoksitsillin 500mg', description: "Keng spektrli antibiotik. Bakterial infeksiyalar: pnevmoniya, bronxit, otit, sinuzit va siydik yo'llari infeksiyalarini davolashda ishlatiladi.", usage: "1 kapsula kuniga 3 marta 7-10 kun davomida. Shifokor tayinlagan dozadan oshirmang.", sideEffects: "Diareya, teri toshmasi, ko'ngil aynishi, qorin og'rig'i." },
    ru: { name: 'Амоксициллин', category: 'Антибиотик', ingredient: 'Амоксициллин 500мг', description: 'Антибиотик широкого спектра. Применяется при пневмонии, бронхите, отите, синусите и инфекциях мочевыводящих путей.', usage: '1 капсула 3 раза в день 7-10 дней. Не превышайте дозу.', sideEffects: 'Диарея, кожная сыпь, тошнота, боль в животе.' },
    en: { name: 'Amoxicillin', category: 'Antibiotic', ingredient: 'Amoxicillin 500mg', description: 'Broad-spectrum antibiotic. Used for pneumonia, bronchitis, otitis, sinusitis and urinary tract infections.', usage: '1 capsule 3 times daily for 7-10 days. Do not exceed prescribed dose.', sideEffects: 'Diarrhea, skin rash, nausea, abdominal pain.' },
  },
  {
    id: 4, image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&h=400&fit=crop', price: 25000, manufacturer: 'Bayer',
    uz: { name: 'Vitamin C 1000mg', category: 'Vitamin', ingredient: 'Askorbin kislotasi 1000mg', description: "Immunitetni mustahkamlash, shamollashdan himoya qilish uchun. Antioksidant xususiyatga ega.", usage: "1 tabletka kuniga 1 marta suv bilan eritib ichiladi.", sideEffects: "Kam hollarda oshqozon noqulayligi, allergik reaktsiya." },
    ru: { name: 'Витамин C 1000мг', category: 'Витамины', ingredient: 'Аскорбиновая кислота 1000мг', description: 'Для укрепления иммунитета и защиты от простуды. Обладает антиоксидантными свойствами.', usage: '1 таблетка 1 раз в день, растворить в воде.', sideEffects: 'В редких случаях дискомфорт в желудке, аллергия.' },
    en: { name: 'Vitamin C 1000mg', category: 'Vitamins', ingredient: 'Ascorbic acid 1000mg', description: 'Strengthens immunity and protects against colds. Has antioxidant properties.', usage: '1 tablet once daily dissolved in water.', sideEffects: 'Rarely stomach discomfort, allergic reaction.' },
  },
  {
    id: 5, image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop', price: 42000, manufacturer: 'Sanofi',
    uz: { name: 'Magniy B6', category: 'Vitamin', ingredient: 'Magniy laktati + Piridoksin (B6)', description: "Asab tizimini tinchlantiradi, uyqu sifatini yaxshilaydi, mushak spazmlari va stressni kamaytiradi.", usage: "2 tabletka kuniga 2-3 marta ovqat vaqtida. Kurs 1 oy.", sideEffects: "Kam hollarda diareya, oshqozon noqulayligi." },
    ru: { name: 'Магний B6', category: 'Витамины', ingredient: 'Магния лактат + Пиридоксин (B6)', description: 'Успокаивает нервную систему, улучшает сон, снижает мышечные спазмы и стресс.', usage: '2 таблетки 2-3 раза в день во время еды. Курс 1 месяц.', sideEffects: 'В редких случаях диарея, дискомфорт в желудке.' },
    en: { name: 'Magnesium B6', category: 'Vitamins', ingredient: 'Magnesium lactate + Pyridoxine (B6)', description: 'Calms the nervous system, improves sleep quality, reduces muscle spasms and stress.', usage: '2 tablets 2-3 times daily with meals. Course: 1 month.', sideEffects: 'Rarely diarrhea, stomach discomfort.' },
  },
  {
    id: 6, image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=400&h=300&fit=crop&q=80', price: 15000, manufacturer: 'Schering-Plough',
    uz: { name: 'Loratadin', category: 'Allergiya', ingredient: 'Loratadin 10mg', description: "Allergik rinit, urtikaria va boshqa allergik reaktsiyalarni davolashda ishlatiladi. Uyquchanlik bermaydi.", usage: "1 tabletka kuniga 1 marta. 12 yoshdan kattalar uchun.", sideEffects: "Kam hollarda bosh og'rig'i, og'iz qurishi, charchoq." },
    ru: { name: 'Лоратадин', category: 'Аллергия', ingredient: 'Лоратадин 10мг', description: 'Применяется при аллергическом рините, крапивнице и других аллергических реакциях. Не вызывает сонливость.', usage: '1 таблетка 1 раз в день. Для взрослых от 12 лет.', sideEffects: 'В редких случаях головная боль, сухость во рту, усталость.' },
    en: { name: 'Loratadine', category: 'Allergy', ingredient: 'Loratadine 10mg', description: 'Used for allergic rhinitis, urticaria and other allergic reactions. Non-drowsy.', usage: '1 tablet once daily. For adults 12 years and older.', sideEffects: 'Rarely headache, dry mouth, fatigue.' },
  },
  {
    id: 7, image: 'https://images.unsplash.com/photo-1585435557343-3b092031a831?w=400&h=400&fit=crop', price: 22000, manufacturer: 'AstraZeneca',
    uz: { name: 'Omeprazol', category: 'Oshqozon', ingredient: 'Omeprazol 20mg', description: "Oshqozon yarasi, gastrit, reflyuks kasalligini davolashda ishlatiladi. Oshqozon kislotasini kamaytiradi.", usage: "1 kapsula kuniga 1-2 marta ovqatdan 30 daqiqa oldin. Kurs 2-4 hafta.", sideEffects: "Bosh og'rig'i, diareya, qorin og'rig'i, ko'ngil aynishi." },
    ru: { name: 'Омепразол', category: 'Желудок', ingredient: 'Омепразол 20мг', description: 'Применяется при язве желудка, гастрите, рефлюксной болезни. Снижает кислотность желудка.', usage: '1 капсула 1-2 раза в день за 30 мин до еды. Курс 2-4 недели.', sideEffects: 'Головная боль, диарея, боль в животе, тошнота.' },
    en: { name: 'Omeprazole', category: 'Stomach', ingredient: 'Omeprazole 20mg', description: 'Used for stomach ulcers, gastritis, reflux disease. Reduces stomach acid.', usage: '1 capsule 1-2 times daily 30 min before meals. Course: 2-4 weeks.', sideEffects: 'Headache, diarrhea, abdominal pain, nausea.' },
  },
  {
    id: 8, image: 'https://images.unsplash.com/photo-1550572017-edd951b55104?w=400&h=300&fit=crop&q=80', price: 48000, manufacturer: 'UCB Pharma',
    uz: { name: 'Nootropil', category: 'Asab tizimi', ingredient: 'Piracetam 800mg', description: "Miyaga qon aylanishini yaxshilaydi, xotirani kuchaytiradi. Bosh miya faoliyatini oshiruvchi nootropik preparat.", usage: "1-2 tabletka kuniga 2-3 marta. Kurs 1-3 oy.", sideEffects: "Uyqusizlik, asabiylashish, oshqozon noqulayligi." },
    ru: { name: 'Ноотропил', category: 'Нервная система', ingredient: 'Пирацетам 800мг', description: 'Улучшает мозговое кровообращение, укрепляет память. Ноотропный препарат для улучшения работы мозга.', usage: '1-2 таблетки 2-3 раза в день. Курс 1-3 месяца.', sideEffects: 'Бессонница, нервозность, дискомфорт в желудке.' },
    en: { name: 'Nootropil', category: 'Nervous System', ingredient: 'Piracetam 800mg', description: 'Improves brain blood circulation and strengthens memory. Nootropic for brain function enhancement.', usage: '1-2 tablets 2-3 times daily. Course: 1-3 months.', sideEffects: 'Insomnia, nervousness, stomach discomfort.' },
  },
  {
    id: 9, image: 'https://images.unsplash.com/photo-1626716493137-b67fe9501e76?w=400&h=400&fit=crop', price: 10000, manufacturer: 'Bayer',
    uz: { name: 'Aspirin', category: "Og'riq qoldiruvchi", ingredient: 'Atsetilsalitsil kislotasi 500mg', description: "Og'riq qoldiruvchi, isitmani tushiruvchi va yallig'lanishga qarshi. Qon suyultiruvchi xususiyatga ega.", usage: "1 tabletka kuniga 1-3 marta ovqatdan keyin. Bolalarga berilmaydi.", sideEffects: "Oshqozon qon ketishi xavfi, allergik reaktsiya, quloq shovqini." },
    ru: { name: 'Аспирин', category: 'Обезболивающее', ingredient: 'Ацетилсалициловая кислота 500мг', description: 'Обезболивающее, жаропонижающее и противовоспалительное. Обладает кроворазжижающим свойством.', usage: '1 таблетка 1-3 раза в день после еды. Не давать детям.', sideEffects: 'Риск желудочного кровотечения, аллергия, шум в ушах.' },
    en: { name: 'Aspirin', category: 'Pain Relief', ingredient: 'Acetylsalicylic acid 500mg', description: 'Pain reliever, fever reducer and anti-inflammatory. Has blood-thinning properties.', usage: '1 tablet 1-3 times daily after meals. Not for children.', sideEffects: 'Risk of stomach bleeding, allergic reaction, tinnitus.' },
  },
  {
    id: 10, image: 'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?w=400&h=400&fit=crop&q=80', price: 40000, manufacturer: 'Pfizer',
    uz: { name: 'Azitromitsin', category: 'Antibiotik', ingredient: 'Azitromitsin 500mg', description: "Yuqori nafas yo'llari, quloq, teri va yumshoq to'qimalar infeksiyalarini davolashda ishlatiladi.", usage: "1 tabletka kuniga 1 marta 3 kun davomida. Ovqatdan 1 soat oldin yoki 2 soat keyin.", sideEffects: "Diareya, ko'ngil aynishi, qorin og'rig'i." },
    ru: { name: 'Азитромицин', category: 'Антибиотик', ingredient: 'Азитромицин 500мг', description: 'Применяется при инфекциях верхних дыхательных путей, ушей, кожи и мягких тканей.', usage: '1 таблетка 1 раз в день 3 дня. За 1 час до или 2 часа после еды.', sideEffects: 'Диарея, тошнота, боль в животе.' },
    en: { name: 'Azithromycin', category: 'Antibiotic', ingredient: 'Azithromycin 500mg', description: 'Used for upper respiratory, ear, skin and soft tissue infections.', usage: '1 tablet once daily for 3 days. 1 hour before or 2 hours after meals.', sideEffects: 'Diarrhea, nausea, abdominal pain.' },
  },
  {
    id: 11, image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?w=400&h=400&fit=crop', price: 14000, manufacturer: 'UCB Pharma',
    uz: { name: 'Setirizin', category: 'Allergiya', ingredient: 'Setirizin digidroklorid 10mg', description: "Allergik rinit, toshmalar va allergik konjuktivitni davolashda ishlatiladi.", usage: "1 tabletka kechqurun kuniga 1 marta.", sideEffects: "Engil uyquchanlik, og'iz qurishi, bosh og'rig'i." },
    ru: { name: 'Цетиризин', category: 'Аллергия', ingredient: 'Цетиризина дигидрохлорид 10мг', description: 'Применяется при аллергическом рините, сыпи и аллергическом конъюнктивите.', usage: '1 таблетка вечером 1 раз в день.', sideEffects: 'Лёгкая сонливость, сухость во рту, головная боль.' },
    en: { name: 'Cetirizine', category: 'Allergy', ingredient: 'Cetirizine dihydrochloride 10mg', description: 'Used for allergic rhinitis, rashes and allergic conjunctivitis.', usage: '1 tablet in the evening once daily.', sideEffects: 'Mild drowsiness, dry mouth, headache.' },
  },
  {
    id: 12, image: 'https://images.unsplash.com/photo-1512069772995-ec65ed45afd6?w=400&h=400&fit=crop', price: 28000, manufacturer: 'GlaxoSmithKline',
    uz: { name: 'Koldreks', category: 'Shamollash', ingredient: 'Paracetamol + Fenilefrin + Vitamin C', description: "Shamollash belgilari: burun bitishi, isitma, bosh og'rig'i, tomoq og'rig'iga qarshi kompleks dori.", usage: "1 paketni issiq suvda eritib, kuniga 3-4 marta ichiladi.", sideEffects: "Uyquchanlik, ko'ngil aynishi, qon bosimi oshishi." },
    ru: { name: 'Колдрекс', category: 'Простуда', ingredient: 'Парацетамол + Фенилэфрин + Витамин C', description: 'Комплексное средство от простуды: заложенность носа, температура, головная и боль в горле.', usage: '1 пакет растворить в горячей воде, 3-4 раза в день.', sideEffects: 'Сонливость, тошнота, повышение давления.' },
    en: { name: 'Coldrex', category: 'Cold & Flu', ingredient: 'Paracetamol + Phenylephrine + Vitamin C', description: 'Complex cold remedy: nasal congestion, fever, headache, sore throat.', usage: '1 sachet dissolved in hot water, 3-4 times daily.', sideEffects: 'Drowsiness, nausea, blood pressure increase.' },
  }
];

export function getMedicines(lang = 'uz') {
  return medicinesData.map(m => ({
    id: m.id,
    image: m.image,
    price: m.price,
    manufacturer: m.manufacturer,
    ...m[lang] || m.uz,
  }));
}

// Default export for backward compatibility
export const medicines = getMedicines('uz');
