const places = [
  // AMMAN
  { id: 1, name: "Jordan University Hospital", nameAr: "مستشفى الجامعة الأردنية", city: "Amman", category: "hospital", lat: 31.9913, lng: 35.8715, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 2, name: "King Hussein Medical Center", nameAr: "المركز الطبي الملكي", city: "Amman", category: "hospital", lat: 31.9639, lng: 35.9094, features: ["ramp", "elevator", "accessible_toilet", "parking", "braille"] },
  { id: 3, name: "University of Jordan", nameAr: "الجامعة الأردنية", city: "Amman", category: "university", lat: 31.9913, lng: 35.8709, features: ["ramp", "elevator", "parking", "accessible_toilet"] },
  { id: 4, name: "The University of Jordan Hospital", nameAr: "مستشفى الجامعة", city: "Amman", category: "hospital", lat: 31.9800, lng: 35.8800, features: ["ramp", "elevator", "accessible_toilet"] },
  { id: 5, name: "City Mall Amman", nameAr: "سيتي مول عمان", city: "Amman", category: "restaurant", lat: 31.9635, lng: 35.8617, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 6, name: "Mecca Mall", nameAr: "مكة مول", city: "Amman", category: "restaurant", lat: 31.9569, lng: 35.8496, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 7, name: "Grand Hyatt Amman", nameAr: "غراند هايات عمان", city: "Amman", category: "hotel", lat: 31.9497, lng: 35.9189, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 8, name: "Four Seasons Amman", nameAr: "فور سيزونز عمان", city: "Amman", category: "hotel", lat: 31.9786, lng: 35.8638, features: ["ramp", "elevator", "accessible_toilet", "parking", "braille"] },
  { id: 9, name: "King Abdullah Mosque", nameAr: "مسجد الملك عبدالله", city: "Amman", category: "mosque", lat: 31.9796, lng: 35.9015, features: ["ramp", "accessible_toilet", "parking"] },
  { id: 10, name: "Al-Hussein Public Parks", nameAr: "حدائق الحسين العامة", city: "Amman", category: "park", lat: 31.9856, lng: 35.9322, features: ["ramp", "parking"] },

  // IRBID
  { id: 11, name: "King Abdullah University Hospital", nameAr: "مستشفى الملك عبدالله الجامعي", city: "Irbid", category: "hospital", lat: 32.4931, lng: 35.9922, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 12, name: "Jordan University of Science and Technology", nameAr: "جامعة العلوم والتكنولوجيا الأردنية", city: "Irbid", category: "university", lat: 32.4800, lng: 35.9930, features: ["ramp", "elevator", "accessible_toilet", "parking", "braille"] },
  { id: 13, name: "Yarmouk University", nameAr: "جامعة اليرموك", city: "Irbid", category: "university", lat: 32.5550, lng: 35.8480, features: ["ramp", "elevator", "parking"] },
  { id: 14, name: "Princess Basma Hospital", nameAr: "مستشفى الأميرة بسمة", city: "Irbid", category: "hospital", lat: 32.5560, lng: 35.8500, features: ["ramp", "accessible_toilet", "parking"] },
  { id: 15, name: "Irbid Grand Hotel", nameAr: "فندق إربد الكبير", city: "Irbid", category: "hotel", lat: 32.5558, lng: 35.8530, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 16, name: "Irbid Municipality Park", nameAr: "حديقة بلدية إربد", city: "Irbid", category: "park", lat: 32.5540, lng: 35.8490, features: ["ramp", "parking"] },

  // ZARQA
  { id: 17, name: "Prince Hashem Military Hospital", nameAr: "مستشفى الأمير هاشم العسكري", city: "Zarqa", category: "hospital", lat: 32.0728, lng: 36.0878, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 18, name: "Zarqa University", nameAr: "جامعة الزرقاء", city: "Zarqa", category: "university", lat: 32.0631, lng: 36.0886, features: ["ramp", "elevator", "parking"] },
  { id: 19, name: "Zarqa Government Hospital", nameAr: "مستشفى الزرقاء الحكومي", city: "Zarqa", category: "hospital", lat: 32.0833, lng: 36.0833, features: ["ramp", "accessible_toilet"] },

  // AQABA
  { id: 20, name: "Aqaba Government Hospital", nameAr: "مستشفى العقبة الحكومي", city: "Aqaba", category: "hospital", lat: 29.5266, lng: 35.0078, features: ["ramp", "accessible_toilet", "parking"] },
  { id: 21, name: "Movenpick Resort Aqaba", nameAr: "منتجع موفنبيك العقبة", city: "Aqaba", category: "hotel", lat: 29.5320, lng: 35.0050, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 22, name: "Aqaba Islamic Mosque", nameAr: "مسجد العقبة الإسلامي", city: "Aqaba", category: "mosque", lat: 29.5167, lng: 35.0000, features: ["ramp", "accessible_toilet"] },
  { id: 23, name: "Aqaba Marine Park", nameAr: "المنتزه البحري العقبة", city: "Aqaba", category: "park", lat: 29.4833, lng: 34.9833, features: ["ramp", "parking"] },

  // PETRA
  { id: 24, name: "Petra Visitor Center", nameAr: "مركز زوار البتراء", city: "Petra", category: "park", lat: 30.3285, lng: 35.4444, features: ["ramp", "accessible_toilet", "parking"] },
  { id: 25, name: "Petra Guest House Hotel", nameAr: "فندق بيت ضيافة البتراء", city: "Petra", category: "hotel", lat: 30.3217, lng: 35.4788, features: ["ramp", "accessible_toilet", "parking"] },

  // MADABA
  { id: 26, name: "Madaba Government Hospital", nameAr: "مستشفى مادبا الحكومي", city: "Madaba", category: "hospital", lat: 31.7167, lng: 35.8000, features: ["ramp", "accessible_toilet"] },
  { id: 27, name: "St. George Church Madaba", nameAr: "كنيسة القديس جورج مادبا", city: "Madaba", category: "mosque", lat: 31.7169, lng: 35.7936, features: ["ramp", "parking"] },

  // SALT
  { id: 28, name: "Al-Salt Government Hospital", nameAr: "مستشفى السلط الحكومي", city: "Salt", category: "hospital", lat: 32.0333, lng: 35.7333, features: ["ramp", "accessible_toilet"] },
  { id: 29, name: "Al-Salt Park", nameAr: "حديقة السلط", city: "Salt", category: "park", lat: 32.0372, lng: 35.7278, features: ["ramp"] },

  // JERASH
  { id: 30, name: "Jerash Archaeological Site", nameAr: "الجرش الأثري", city: "Jerash", category: "park", lat: 32.2742, lng: 35.8911, features: ["ramp", "parking", "accessible_toilet"] },

  // KARAK
  { id: 31, name: "Karak Government Hospital", nameAr: "مستشفى الكرك الحكومي", city: "Karak", category: "hospital", lat: 31.1833, lng: 35.7000, features: ["ramp", "accessible_toilet"] },
  { id: 32, name: "Karak Castle", nameAr: "قلعة الكرك", city: "Karak", category: "park", lat: 31.1794, lng: 35.7044, features: ["parking"] },

  // MAFRAQ
  { id: 33, name: "Princess Rahma Hospital Mafraq", nameAr: "مستشفى الأميرة رحمة المفرق", city: "Mafraq", category: "hospital", lat: 32.3417, lng: 36.2042, features: ["ramp", "accessible_toilet", "parking"] },

  // TAFILAH
  { id: 34, name: "Tafilah Government Hospital", nameAr: "مستشفى الطفيلة الحكومي", city: "Tafilah", category: "hospital", lat: 30.8333, lng: 35.6000, features: ["ramp", "accessible_toilet"] },

  // DEAD SEA
  { id: 35, name: "Marriott Dead Sea Resort", nameAr: "منتجع ماريوت البحر الميت", city: "Dead Sea", category: "hotel", lat: 31.7167, lng: 35.5833, features: ["ramp", "elevator", "accessible_toilet", "parking"] },
  { id: 36, name: "Dead Sea Panorama Complex", nameAr: "مجمع بانوراما البحر الميت", city: "Dead Sea", category: "park", lat: 31.7500, lng: 35.5667, features: ["ramp", "accessible_toilet", "parking"] }
];