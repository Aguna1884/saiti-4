export interface CommodityItem {
  name: string;
  price2012: number;
  price2026: number;
  image: string;
  category: 'food' | 'fuel' | 'utility';
}

export interface MigrationItem {
  name: string;
  amount2003_2012: number;
  amount2013_2026: number;
  image: string;
}

export interface CitizenshipNationalityRow {
  country_en: string;
  country_ka: string;
  val2003_2012: number;
  val2013_2026: number;
  emoji: string;
}

export interface CitizenshipYearlyTrend {
  year: number;
  acquired: number;
  revoked: number;
}

export interface CitizenshipRevocationRow {
  country_en: string;
  country_ka: string;
  count: number;
  emoji: string;
}

export interface CensusRegionPopulation {
  region_en: string;
  region_ka: string;
  pop2014: number;
  pop2024: number;
  changePct: number;
}

export interface CitizenshipCountryYearlyData {
  country_en: string;
  country_ka: string;
  emoji: string;
  yearly: { [year: number]: number };
}

export interface AbandonedVillageInfo {
  id: string;
  name_en: string;
  name_ka: string;
  details_en: string;
  details_ka: string;
  emoji: string;
}

export interface ExtendedMacroItem {
  id: string;
  category: string;
  name_en: string;
  name_ka: string;
  value2012_en: string | number;
  value2012_ka: string | number;
  value2026_en: string | number;
  value2026_ka: string | number;
  trend: 'positive' | 'negative' | 'neutral';
  image: string;
}

export interface SocietalItem {
  id: string;
  category: string;
  name_en: string;
  name_ka: string;
  value2012_en: string | number;
  value2012_ka: string | number;
  value2026_en: string | number;
  value2026_ka: string | number;
  trend: 'positive' | 'negative' | 'neutral';
  image: string;
}

export interface MinistryBudgetRow {
  id: string;
  name_en: string;
  name_ka: string;
  valBaseline: string;
  val2023: string;
  val2024: string;
  val2025: string;
  val2026: string;
  note_en: string;
  note_ka: string;
}

export const commodityData: CommodityItem[] = [
  {
    name: "Bread (500g)",
    price2012: 0.75,
    price2026: 1.86,
    image: "./assets/bread.png",
    category: "food"
  },
  {
    name: "Wheat Flour (1kg)",
    price2012: 1.10,
    price2026: 2.85,
    image: "./assets/flour.png",
    category: "food"
  },
  {
    name: "Rice (1kg)",
    price2012: 1.60,
    price2026: 4.10,
    image: "./assets/rice.png",
    category: "food"
  },
  {
    name: "Macaroni (1kg)",
    price2012: 1.40,
    price2026: 3.50,
    image: "./assets/macaroni.png",
    category: "food"
  },
  {
    name: "Petrol (95 Octane 1L)",
    price2012: 2.30,
    price2026: 3.77,
    image: "./assets/petrol.png",
    category: "fuel"
  },
  {
    name: "Diesel (1L)",
    price2012: 2.45,
    price2026: 4.17,
    image: "./assets/diesel.png",
    category: "fuel"
  },
  {
    name: "Sunflower Oil (1L)",
    price2012: 2.80,
    price2026: 6.50,
    image: "./assets/oil.png",
    category: "food"
  },
  {
    name: "Beef (1kg)",
    price2012: 13.50,
    price2026: 27.99,
    image: "./assets/beef.png",
    category: "food"
  },
  {
    name: "Pork (1kg)",
    price2012: 11.50,
    price2026: 24.50,
    image: "./assets/pork.png",
    category: "food"
  },
  {
    name: "Chicken Fillets (1kg)",
    price2012: 8.00,
    price2026: 18.66,
    image: "./assets/chicken.png",
    category: "food"
  },
  {
    name: "Eggs (1 Dozen)",
    price2012: 3.10,
    price2026: 7.15,
    image: "./assets/eggs.png",
    category: "food"
  },
  {
    name: "Local Cheese (1kg)",
    price2012: 6.00,
    price2026: 19.50,
    image: "./assets/cheese.png",
    category: "food"
  },
  {
    name: "Milk (1L)",
    price2012: 1.20,
    price2026: 5.41,
    image: "./assets/milk.png",
    category: "food"
  },
  {
    name: "Tomatoes (1kg)",
    price2012: 1.80,
    price2026: 4.97,
    image: "./assets/tomatoes.png",
    category: "food"
  },
  {
    name: "Potatoes (1kg)",
    price2012: 0.70,
    price2026: 1.86,
    image: "./assets/potatoes.png",
    category: "food"
  },
  {
    name: "Onions (1kg)",
    price2012: 0.85,
    price2026: 2.17,
    image: "./assets/onions.png",
    category: "food"
  },
  {
    name: "Electricity (1 kWh)",
    price2012: 0.13,
    price2026: 0.20,
    image: "./assets/electricity.png",
    category: "utility"
  },
  {
    name: "Natural Gas (1 m3)",
    price2012: 0.46,
    price2026: 0.54,
    image: "./assets/gas.png",
    category: "utility"
  },
  {
    name: "Water (1 m3)",
    price2012: 0.27,
    price2026: 0.50,
    image: "./assets/water.png",
    category: "utility"
  }
];

export const migrationData: MigrationItem[] = [
  {
    name: "Immigrants",
    amount2003_2012: 69063,
    amount2013_2026: 131501,
    image: "./assets/immigrant.png"
  },
  {
    name: "Emigrants",
    amount2003_2012: 90584,
    amount2013_2026: 114374,
    image: "./assets/emigrant.png"
  }
];

// NOTE: 2003-2012 epoch data sourced from 2005-2013 Geostat aggregates.
// Only Russia, Turkey, Israel, Azerbaijan are explicitly named in the source.
// val2003_2012 = 0 indicates data was not disaggregated by nationality in the source.
export const citizenshipByNationalityData: CitizenshipNationalityRow[] = [
  { country_en: "Russian Federation", country_ka: "რუსეთის ფედერაცია", val2003_2012: 37462, val2013_2026: 26259, emoji: "🇷🇺" },
  { country_en: "Turkey",             country_ka: "თურქეთი",           val2003_2012: 3464,  val2013_2026: 742,   emoji: "🇹🇷" },
  { country_en: "Israel",             country_ka: "ისრაელი",           val2003_2012: 3367,  val2013_2026: 1217,  emoji: "🇮🇱" },
  { country_en: "Azerbaijan",         country_ka: "აზერბაიჯანი",       val2003_2012: 1705,  val2013_2026: 0,     emoji: "🇦🇿" },
  { country_en: "Armenia",            country_ka: "სომხეთი",           val2003_2012: 0,     val2013_2026: 1966,  emoji: "🇦🇲" },
  { country_en: "Ukraine",            country_ka: "უკრაინა",           val2003_2012: 0,     val2013_2026: 1610,  emoji: "🇺🇦" },
  { country_en: "United States",      country_ka: "აშშ",               val2003_2012: 0,     val2013_2026: 2012,  emoji: "🇺🇸" },
  { country_en: "Germany",            country_ka: "გერმანია",           val2003_2012: 0,     val2013_2026: 707,   emoji: "🇩🇪" },
  { country_en: "Greece",             country_ka: "საბერძნეთი",         val2003_2012: 0,     val2013_2026: 894,   emoji: "🇬🇷" },
  { country_en: "United Kingdom",     country_ka: "დიდი ბრიტანეთი",   val2003_2012: 0,     val2013_2026: 485,   emoji: "🇬🇧" },
  { country_en: "Other Countries",    country_ka: "სხვა ქვეყნები",    val2003_2012: 7069,  val2013_2026: 3169,  emoji: "🌍" }
];

export const citizenshipRevocationData: CitizenshipRevocationRow[] = [
  { country_en: "Russian Federation", country_ka: "რუსეთის ფედერაცია", count: 639, emoji: "🇷🇺" },
  { country_en: "Greece", country_ka: "საბერძნეთი", count: 209, emoji: "🇬🇷" },
  { country_en: "Turkey", country_ka: "თურქეთი", count: 121, emoji: "🇹🇷" },
  { country_en: "Other Countries", country_ka: "სხვა ქვეყნები", count: 457, emoji: "🌍" }
];

export const citizenshipYearlyData: CitizenshipYearlyTrend[] = [
  { year: 2015, acquired: 4016, revoked: 5341 },
  { year: 2016, acquired: 4879, revoked: 3108 },
  { year: 2017, acquired: 4447, revoked: 3282 },
  { year: 2018, acquired: 4019, revoked: 2323 },
  { year: 2019, acquired: 2991, revoked: 2135 },
  { year: 2020, acquired: 2324, revoked: 1160 },
  { year: 2021, acquired: 2485, revoked: 1740 },
  { year: 2022, acquired: 4869, revoked: 2881 },
  { year: 2023, acquired: 3111, revoked: 3756 },
  { year: 2024, acquired: 3587, revoked: 1592 },
  { year: 2025, acquired: 2333, revoked: 1426 }
];

export const censusPopulationData: CensusRegionPopulation[] = [
  { region_en: "Tbilisi (Capital)", region_ka: "თბილისი (დედაქალაქი)", pop2014: 1108717, pop2024: 1331485, changePct: 20.1 },
  { region_en: "Adjara A.R.", region_ka: "აჭარის ა.რ.", pop2014: 333953, pop2024: 402929, changePct: 20.7 },
  { region_en: "Batumi (City)", region_ka: "ბათუმი (ქალაქი)", pop2014: 152839, pop2024: 235668, changePct: 54.2 },
  { region_en: "Kvemo Kartli", region_ka: "ქვემო ქართლი", pop2014: 423986, pop2024: 441630, changePct: 4.2 },
  { region_en: "Guria", region_ka: "გურია", pop2014: 113350, pop2024: 102408, changePct: -9.7 },
  { region_en: "Samegrelo-Zemo Svaneti", region_ka: "სამეგრელო-ზემო სვანეთი", pop2014: 330761, pop2024: 305597, changePct: -7.6 },
  { region_en: "Racha-Lechkhumi & Kvemo Svaneti", region_ka: "რაჭა-ლეჩხუმი და ქვემო სვანეთი", pop2014: 32089, pop2024: 29901, changePct: -6.8 }
];

// Yearly data sourced from Geostat Tables 2 (2015-2021) and 3 (2022-2025).
export const citizenshipCountryYearlyData: CitizenshipCountryYearlyData[] = [
  {
    country_en: "Russian Federation",
    country_ka: "რუსეთის ფედერაცია",
    emoji: "🇷🇺",
    yearly: { 2015: 2364, 2016: 2798, 2017: 2707, 2018: 2666, 2019: 2133, 2020: 1465, 2021: 1864, 2022: 4104, 2023: 2404, 2024: 2361, 2025: 1393 }
  },
  {
    country_en: "United States",
    country_ka: "აშშ",
    emoji: "🇺🇸",
    yearly: { 2015: 346, 2016: 365, 2017: 325, 2018: 206, 2019: 111, 2020: 178, 2021: 86, 2022: 108, 2023: 96, 2024: 110, 2025: 81 }
  },
  {
    country_en: "Armenia",
    country_ka: "სომხეთი",
    emoji: "🇦🇲",
    yearly: { 2015: 183, 2016: 363, 2017: 309, 2018: 275, 2019: 178, 2020: 122, 2021: 101, 2022: 108, 2023: 92, 2024: 131, 2025: 104 }
  },
  {
    country_en: "Ukraine",
    country_ka: "უკრაინა",
    emoji: "🇺🇦",
    yearly: { 2015: 182, 2016: 197, 2017: 209, 2018: 183, 2019: 132, 2020: 107, 2021: 113, 2022: 107, 2023: 91, 2024: 175, 2025: 114 }
  },
  {
    country_en: "Israel",
    country_ka: "ისრაელი",
    emoji: "🇮🇱",
    yearly: { 2015: 169, 2016: 176, 2017: 109, 2018: 112, 2019: 96, 2020: 89, 2021: 41, 2022: 90, 2023: 123, 2024: 141, 2025: 71 }
  },
  {
    country_en: "Greece",
    country_ka: "საბერძნეთი",
    emoji: "🇬🇷",
    yearly: { 2015: 176, 2016: 173, 2017: 129, 2018: 99, 2019: 59, 2020: 28, 2021: 31, 2022: 40, 2023: 51, 2024: 65, 2025: 43 }
  },
  {
    country_en: "Turkey",
    country_ka: "თურქეთი",
    emoji: "🇹🇷",
    yearly: { 2015: 69, 2016: 109, 2017: 50, 2018: 76, 2019: 62, 2020: 48, 2021: 63, 2022: 58, 2023: 48, 2024: 97, 2025: 62 }
  },
  {
    country_en: "United Kingdom",
    country_ka: "დიდი ბრიტანეთი",
    emoji: "🇬🇧",
    yearly: { 2015: 59, 2016: 53, 2017: 66, 2018: 45, 2019: 37, 2020: 5, 2021: 122, 2022: 19, 2023: 24, 2024: 32, 2025: 23 }
  },
  {
    country_en: "Germany",
    country_ka: "გერმანია",
    emoji: "🇩🇪",
    // 2019 value is listed as "<5" in source; 2021 corrected from erroneous 17 to source-confirmed 7.
    yearly: { 2015: 34, 2016: 28, 2017: 26, 2018: 17, 2019: 3, 2020: 5, 2021: 7, 2022: 15, 2023: 25, 2024: 251, 2025: 296 }
  },
  {
    country_en: "Iran",
    country_ka: "ირანი",
    emoji: "🇮🇷",
    // 2021 corrected from erroneous 4 to source-confirmed 0.
    yearly: { 2015: 14, 2016: 12, 2017: 11, 2018: 11, 2019: 4, 2020: 0, 2021: 0, 2022: 0, 2023: 0, 2024: 0, 2025: 0 }
  }
];

export const abandonedVillagesData: AbandonedVillageInfo[] = [
  {
    id: "khevsureti",
    name_en: "Khevsureti",
    name_ka: "ხევსურეთი",
    details_en: "Experienced a catastrophic 53.6% population decline between 2002 and 2014 due to a lack of winter road connectivity, power grids, and healthcare.",
    details_ka: "2002-2014 წლებში მოსახლეობის 53.6%-იანი კატასტროფული კლება განიცადა ზამთარში გზების ჩაკეტვის, ელექტროენერგიისა და სამედიცინო მომსახურების არარსებობის გამო.",
    emoji: "🏔️"
  },
  {
    id: "truso",
    name_en: "Truso Gorge",
    name_ka: "თრუსოს ხეობა",
    details_en: "Historically home to 65 Ossetian families across 19 villages. By 2014, collapsed to a mere 29 seasonal residents. Ketrisi village was abandoned in 2002.",
    details_ka: "ისტორიულად 19 სოფელში 65 ოსური ოჯახი ცხოვრობდა. 2014 წლისთვის მოსახლეობა 29 სეზონურ მწყემსამდე შემცირდა. სოფელი ქეთრისი 2002 წელს დაიცალა.",
    emoji: "🏚️"
  },
  {
    id: "svaneti",
    name_en: "Kvemo Svaneti (Lentekhi)",
    name_ka: "ქვემო Svaneti (ლენტეხი)",
    details_en: "83% of the population resides in tiny settlements under 200 people. Tsana and Koruldashi are entirely abandoned. Bavari and Zeskho hold just 2 to 11 residents.",
    details_ka: "მოსახლეობის 83% 200 კაცზე ნაკლებ პატარა სოფლებში ცხოვრობს. ცანა და კორულდაში სრულად დაიცალა. ბავარსა და ზესხოში მხოლოდ 2-დან 11-მდე მცხოვრებია.",
    emoji: "⛏️"
  },
  {
    id: "tsalka",
    name_en: "Tsalka Greeks",
    name_ka: "წალკის ბერძნები",
    details_en: "Greek community plummeted from 35,000 in 1989 to 3,000 by 2002 due to mass repatriation. Empty homes were later used to resettle landslide eco-migrants.",
    details_ka: "ბერძნული სათვისტომო 1989 წლის 35,000-დან 2002 წლისთვის 3,000-მდე შემცირდა რეპატრიაციის გამო. ცარიელი სახლები ეკომიგრანტების შესასახლებლად გამოიყენეს.",
    emoji: "🏛️"
  },
  {
    id: "occupation",
    name_en: "Occupation Line",
    name_ka: "საოკუპაციო ხაზი",
    details_en: "Barbed wire fences physically severed communities from farming lands in Sakorintlo, Koda, and Jariasheni, driving youth exodus due to security concerns.",
    details_ka: "მავთულხლართებმა ფიზიკურად გაყო სოფლები (საკორინთლო, კოდა, ჯარიაშენი) სახნავ-სათესი მიწებისგან, რამაც უსაფრთხოების შიშის გამო ახალგაზრდების გადინება გამოიწვია.",
    emoji: "🚧"
  },
  {
    id: "abkhazia",
    name_en: "Abkhazian Ghost Towns",
    name_ka: "აფხაზეთის მოჩვენება-ქალაქები",
    details_en: "Upper Tkuarchal coal mining towns (Akarmara, Dzhantukha) fell from a thriving Soviet population of 15,000 to approximately 200 holdouts living in ruins.",
    details_ka: "ტყვარჩელის ქვანახშირის მაღაროების დასახლებები (აკარმარა, ჯანთუხა) საბჭოთა პერიოდის 15,000 მცხოვრებიდან ნანგრევებში მცხოვრებ 200 ადამიანამდე შემცირდა.",
    emoji: "👻"
  }
];

export const macroData = {
  usdToGel: {
    price2012: 1.63,
    price2026: 2.67
  },
  eurToGel: {
    price2012: 2.10,
    price2026: 3.11
  },
  officialCpiInflation: 45.05
};

export const extendedMacroData: ExtendedMacroItem[] = [
  {
    id: "basic_pension",
    category: "macroeconomic",
    name_en: "Basic Pension",
    name_ka: "საბაზისო პენსია",
    value2012_en: "125 Lari",
    value2012_ka: "125 ლარი",
    value2026_en: "370 Lari",
    value2026_ka: "370 ლარი",
    trend: "positive",
    image: "./assets/pension.svg"
  },
  {
    id: "total_external_debt",
    category: "macroeconomic",
    name_en: "Total External Debt",
    name_ka: "საგარეო ვალი ჯამში",
    value2012_en: "$13.52B",
    value2012_ka: "$13.52 მლრდ",
    value2026_en: "$26.86B",
    value2026_ka: "$26.86 მლრდ",
    trend: "negative",
    image: "./assets/debt.svg"
  },
  {
    id: "debt_per_capita",
    category: "macroeconomic",
    name_en: "Debt Per Capita",
    name_ka: "ვალი ერთ სულ მოსახლეზე",
    value2012_en: "$3,624",
    value2012_ka: "$3,624",
    value2026_en: "$6,817",
    value2026_ka: "$6,817",
    trend: "negative",
    image: "./assets/debt_capita.svg"
  },
  {
    id: "government_internal_debt",
    category: "macroeconomic",
    name_en: "Government Internal Debt",
    name_ka: "საშინაო სახელმწიფო ვალი",
    value2012_en: "1.98B Lari",
    value2012_ka: "1.98 მლრდ ლარი",
    value2026_en: "11.90B Lari",
    value2026_ka: "11.90 მლრდ ლარი",
    trend: "negative",
    image: "./assets/internal_debt.svg"
  },
  {
    id: "defense_funding",
    category: "macroeconomic",
    name_en: "Defense Funding",
    name_ka: "თავდაცვის დაფინანსება",
    value2012_en: "735M Lari",
    value2012_ka: "735 მლნ ლარი",
    value2026_en: "1.5B Lari (approx equivalent isolated)",
    value2026_ka: "დაახლოებით 1.5 მლრდ ლარი (იზოლირებული ეკვივალენტი)",
    trend: "positive",
    image: "./assets/defense.svg"
  },
  {
    id: "eu_aid_subsidies",
    category: "macroeconomic",
    name_en: "EU Aid/Subsidies",
    name_ka: "ევროკავშირის დახმარება/სუბსიდიები",
    value2012_en: "290M Lari",
    value2012_ka: "290 მლნ ლარი",
    value2026_en: "577M Lari (transit specific)",
    value2026_ka: "577 მლნ ლარი (ტრანზიტული დაფინანსება)",
    trend: "positive",
    image: "./assets/eu.svg"
  },
  {
    id: "absolute_poverty_line",
    category: "macroeconomic",
    name_en: "Absolute Poverty Line",
    name_ka: "აბსოლუტური სიღარიბის ზღვარი",
    value2012_en: "30.0%",
    value2012_ka: "30.0%",
    value2026_en: "7.1%",
    value2026_ka: "7.1%",
    trend: "positive",
    image: "./assets/poverty.svg"
  },
  {
    id: "state_budget_expenditures",
    category: "macroeconomic",
    name_en: "State Budget Expenditures",
    name_ka: "სახელმწიფო ბიუჯეტის ხარჯები",
    value2012_en: "7.1B Lari",
    value2012_ka: "7.1 მლრდ ლარი",
    value2026_en: "36.28B Lari",
    value2026_ka: "36.28 მლრდ ლარი",
    trend: "positive",
    image: "./assets/budget.svg"
  }
];

export const societalData: SocietalItem[] = [
  {
    id: "total_convicts",
    category: "societal",
    name_en: "Total Convicts",
    name_ka: "მსჯავრდებულთა საერთო რაოდენობა",
    value2012_en: "22,730",
    value2012_ka: "22,730",
    value2026_en: "22,767",
    value2026_ka: "22,767",
    trend: "neutral",
    image: "./assets/convicts.svg"
  },
  {
    id: "emptied_villages",
    category: "societal",
    name_en: "Emptied Villages",
    name_ka: "დაცლილი სოფლები",
    value2012_en: "143",
    value2012_ka: "143",
    value2026_en: "478 critically empty",
    value2026_ka: "სულ 478 კრიტიკულად დაცლილი სოფელი",
    trend: "negative",
    image: "./assets/villages.svg"
  },
  {
    id: "school_students",
    category: "societal",
    name_en: "School Students",
    name_ka: "სკოლის მოსწავლეები",
    value2012_en: "575,000",
    value2012_ka: "575,000",
    value2026_en: "644,243",
    value2026_ka: "644,243",
    trend: "positive",
    image: "./assets/students.svg"
  },
  {
    id: "live_births",
    category: "societal",
    name_en: "Live Births",
    name_ka: "ცოცხლად დაბადებულები",
    value2012_en: "57,000",
    value2012_ka: "57,000",
    value2026_en: "37,867",
    value2026_ka: "37,867",
    trend: "negative",
    image: "./assets/births.svg"
  },
  {
    id: "deaths",
    category: "societal",
    name_en: "Deaths",
    name_ka: "გარდაცვალება",
    value2012_en: "46,000",
    value2012_ka: "46,000",
    value2026_en: "44,319",
    value2026_ka: "44,319",
    trend: "positive",
    image: "./assets/deaths.svg"
  },
  {
    id: "marriages",
    category: "societal",
    name_en: "Marriages",
    name_ka: "ქორწინება",
    value2012_en: "26,000",
    value2012_ka: "26,000",
    value2026_en: "22,285",
    value2026_ka: "22,285",
    trend: "negative",
    image: "./assets/marriages.svg"
  },
  {
    id: "social_subsistence_recipients",
    category: "societal",
    name_en: "Social Subsistence Recipients",
    name_ka: "სოციალური შემწეობის მიმღებნი",
    value2012_en: "472,000",
    value2012_ka: "472,000",
    value2026_en: "705,000",
    value2026_ka: "705,000",
    trend: "negative",
    image: "./assets/subsistence.svg"
  },
  {
    id: "police_officers",
    category: "societal",
    name_en: "Police Officers",
    name_ka: "პოლიციელები",
    value2012_en: "27,000",
    value2012_ka: "27,000",
    value2026_en: "27,000+",
    value2026_ka: "27,000+",
    trend: "neutral",
    image: "./assets/police.svg"
  },
  {
    id: "public_sector_employees",
    category: "societal",
    name_en: "Public Sector Employees",
    name_ka: "საჯარო სექტორში დასაქმებულები",
    value2012_en: "74,532 core",
    value2012_ka: "74,532 ძირითადი",
    value2026_en: "300,000 total",
    value2026_ka: "სულ 300,000",
    trend: "neutral",
    image: "./assets/public_employees.svg"
  },
  {
    id: "crime_clearance_rate",
    category: "societal",
    name_en: "Crime Clearance Rate",
    name_ka: "დანაშაულის გახსნის მაჩვენებელი",
    value2012_en: "26.0%",
    value2012_ka: "26.0%",
    value2026_en: "70.0%",
    value2026_ka: "70.0%",
    trend: "positive",
    image: "./assets/crime.svg"
  }
];

export const georgiaMinistriesBudget: MinistryBudgetRow[] = [
  {
    id: "total_expenditures",
    name_en: "Total State Budget Expenditures",
    name_ka: "სულ სახელმწიფო ბიუჯეტის ხარჯები",
    valBaseline: "8,120.0 (2012)",
    val2023: "21,302.0",
    val2024: "27,941.7",
    val2025: "27,941.7",
    val2026: "30,881.4",
    note_en: "280% Extreme Upward Scaling",
    note_ka: "280%-იანი ექსტრემალური ზრდა"
  },
  {
    id: "health_social",
    name_en: "Health & Social Affairs",
    name_ka: "ჯანმრთელობისა და სოციალური დაცვის სამინისტრო",
    valBaseline: "3,070.0 (2016)",
    val2023: "6,798.7",
    val2024: "7,829.2",
    val2025: "8,820.0",
    val2026: "9,700.0",
    note_en: "Dominated by Universal Healthcare and Pensions",
    note_ka: "დომინირებს საყოველთაო ჯანდაცვა და პენსიები"
  },
  {
    id: "education_science",
    name_en: "Education, Science, Youth",
    name_ka: "განათლების, მეცნიერებისა და ახალგაზრდობის სამინისტრო",
    valBaseline: "975.2 (2016)",
    val2023: "1,978.6",
    val2024: "2,508.0",
    val2025: "3,085.0",
    val2026: "3,345.0*",
    note_en: "Continuous pedagogical wage escalation",
    note_ka: "პედაგოგთა ხელფასების უწყვეტი ზრდა"
  },
  {
    id: "regional_infra",
    name_en: "Regional Dev. & Infra. (MRDI)",
    name_ka: "რეგიონული განვითარებისა და ინფრასტრუქტურის სამინისტრო",
    valBaseline: "901.0 (2013)",
    val2023: "2,970.0",
    val2024: "3,400.7",
    val2025: "3,125.0",
    val2026: "3,100.0*",
    note_en: "Massive highway and Anaklia Port (53M) funding",
    note_ka: "ჩქაროსნული ავტომაგისტრალების და ანაკლიის პორტის (53 მლნ) დაფინანსება"
  },
  {
    id: "defense",
    name_en: "Defense (MoD)",
    name_ka: "თავდაცვის სამინისტრო",
    valBaseline: "~135.4 (2018)",
    val2023: "1,260.0",
    val2024: "1,380.0",
    val2025: "1,600.0",
    val2026: "1,800.0",
    note_en: "Hard Security and 20% Military Wage Hikes",
    note_ka: "ეროვნული უსაფრთხოება და სამხედროთა ხელფასების 20%-იანი ზრდა"
  },
  {
    id: "internal_affairs",
    name_en: "Internal Affairs (MIA)",
    name_ka: "შინაგან საქმეთა სამინისტრო",
    valBaseline: "595.0 (2016)",
    val2023: "1,070.0",
    val2024: "1,260.0",
    val2025: "1,350.0",
    val2026: ">1,400.0",
    note_en: "Sustained Police Wage Augmentation",
    note_ka: "პოლიციელთა ხელფასების მუდმივი ზრდა"
  },
  {
    id: "economy_dev",
    name_en: "Economy & Sustainable Dev.",
    name_ka: "ეკონომიკისა და მდგრადი განვითარების სამინისტრო",
    valBaseline: "N/A",
    val2023: "654.0",
    val2024: "801.0",
    val2025: "947.0",
    val2026: ">950.0",
    note_en: "Enterprise Georgia Subsidization (270M in 2026)",
    note_ka: "„აწარმოე საქართველოში“ სუბსიდირება (270 მლნ 2026-ში)"
  },
  {
    id: "agriculture_env",
    name_en: "Agriculture & Environment",
    name_ka: "გარემოს დაცვისა და სოფლის მეურნეობის სამინისტრო",
    valBaseline: "100.0 (2011/12)",
    val2023: "689.0",
    val2024: "688.0",
    val2025: "808.1",
    val2026: "~840.0",
    note_en: "700% growth for Food Security and processing",
    note_ka: "700%-იანი ზრდა სასურსათო უსაფრთხოებისა და გადამუშავებისთვის"
  },
  {
    id: "justice",
    name_en: "Justice",
    name_ka: "იუსტიციის სამინისტრო",
    valBaseline: "N/A",
    val2023: "369.0",
    val2024: "427.0",
    val2025: "442.0",
    val2026: ">450.0",
    note_en: "Administrative and Penitentiary Growth",
    note_ka: "ადმინისტრაციული და პენიტენციური სისტემის ზრდა"
  },
  {
    id: "foreign_affairs",
    name_en: "Foreign Affairs (MFA)",
    name_ka: "საგარეო საქმეთა სამინისტრო",
    valBaseline: "N/A",
    val2023: "183.0",
    val2024: "200.0",
    val2025: "215.0",
    val2026: "N/A",
    note_en: "79 Staff reduced from Euro-Atlantic divisions",
    note_ka: "შემცირდა 79 თანამშრომელი ევროატლანტიკური მიმართულებით"
  },
  {
    id: "culture_sport",
    name_en: "Culture / Sport",
    name_ka: "კულტურისა და სპორტის სამინისტრო",
    valBaseline: "N/A",
    val2023: "401.2 (Combined)",
    val2024: "515.0 (Combined)",
    val2025: "596.0 (Split)",
    val2026: "1,100.0+ (Combined)",
    note_en: "Highly Volatile Institutional Restructuring",
    note_ka: "მაღალი არასტაბილურობის ინსტიტუციური რესტრუქტურიზაცია"
  },
  {
    id: "finance",
    name_en: "Finance (MoF)",
    name_ka: "ფინანსთა სამინისტრო",
    valBaseline: "N/A",
    val2023: "106.0",
    val2024: "121.0",
    val2025: "121.0",
    val2026: ">121.0",
    note_en: "Lean operational scaling",
    note_ka: "ოპტიმალური საოპერაციო გაფართოება"
  }
];

export interface GovernmentSalaryRow {
  id: string;
  position_en: string;
  position_ka: string;
  val2012: string;
  val2013_2024: string;
  val2025: string;
  val2026: string;
  note_en: string;
  note_ka: string;
}

export const governmentSalaries: GovernmentSalaryRow[] = [
  {
    id: "mp",
    position_en: "Member of Parliament",
    position_ka: "პარლამენტის წევრი",
    val2012: "2,865 ₾",
    val2013_2024: "4,624 ₾",
    val2025: "11,680 ₾",
    val2026: "12,800 ₾",
    note_en: "Included bonuses in 2012; shifted to coefficient system in 2025.",
    note_ka: "2012-ში მოიცავდა პრემიებს; 2025 წლიდან ამოქმედდა კოეფიციენტური სისტემა."
  },
  {
    id: "pm",
    position_en: "Prime Minister",
    position_ka: "პრემიერ-მინისტრი",
    val2012: "4,250 ₾",
    val2013_2024: "4,250 ₾",
    val2025: "4,250 ₾",
    val2026: "16,000 ₾",
    note_en: "Unchanged since 2012; maximum coefficient 10.0 active in 2026.",
    note_ka: "უცვლელი იყო 2012-დან; 2026 წელს ამოქმედდა მაქსიმალური კოეფიციენტი 10.0."
  },
  {
    id: "deputy_pm",
    position_en: "Deputy Prime Minister",
    position_ka: "ვიცე-პრემიერი",
    val2012: "3,540 ₾",
    val2013_2024: "3,540 ₾",
    val2025: "3,540 ₾",
    val2026: "13,600 ₾",
    note_en: "Equated to Minister coefficient 8.5 in 2026.",
    note_ka: "2026 წელს გაუტოლდა მინისტრის კოეფიციენტს (8.5)."
  },
  {
    id: "president",
    position_en: "President of Georgia",
    position_ka: "საქართველოს პრეზიდენტი",
    val2012: "6,900 ₾",
    val2013_2024: "7,200 ₾ (2013-2025)",
    val2025: "7,200 ₾",
    val2026: "16,000 ₾",
    note_en: "Coefficient 10.0 active for the new president in 2026.",
    note_ka: "2026 წლიდან ახალი პრეზიდენტისთვის ამოქმედდა კოეფიციენტი 10.0."
  },
  {
    id: "speaker",
    position_en: "Parliament Speaker",
    position_ka: "პარლამენტის თავმჯდომარე",
    val2012: "4,450 ₾",
    val2013_2024: "6,740 ₾",
    val2025: "14,600 ₾",
    val2026: "16,000 ₾",
    note_en: "Maximum coefficient 10.0 applied starting 2026.",
    note_ka: "2026 წლიდან ამოქმედდა მაქსიმალური კოეფიციენტი 10.0."
  },
  {
    id: "committee_chair",
    position_en: "Committee Chair",
    position_ka: "კომიტეტის თავმჯდომარე",
    val2012: "N/A",
    val2013_2024: "5,540 ₾",
    val2025: "12,556 ₾",
    val2026: "13,760 ₾",
    note_en: "Base salary scaling active in 2026.",
    note_ka: "ანაზღაურება გაიზარდა საბაზო სარგოს ზრდის შესაბამისად."
  },
  {
    id: "minister",
    position_en: "Minister",
    position_ka: "მინისტრი",
    val2012: "10,000 ₾",
    val2013_2024: "6,300 ₾ (2014-2024)",
    val2025: "6,300 ₾",
    val2026: "13,600 ₾",
    note_en: "2012 included high bonuses; 2026 uses coefficient 8.5.",
    note_ka: "2012-ში მაღალი იყო პრემიების ხარჯზე; 2026 წლიდან კოეფიციენტია 8.5."
  },
  {
    id: "regional_mayor",
    position_en: "Regional Mayor / District Head",
    position_ka: "რეგიონული მერი / გამგებელი",
    val2012: "1,800 ₾ (2012-2020)",
    val2013_2024: "4,500 ₾ (2021-2024)",
    val2025: "8,000 ₾ - 10,620 ₾",
    val2026: "8,000 ₾ - 10,620 ₾",
    note_en: "Tbilisi Mayor: 10,620 ₾, District Head: 8,000 ₾.",
    note_ka: "თბილისის მერი: 10,620 ₾, გამგებელი: 8,000 ₾."
  },
  {
    id: "bonuses",
    position_en: "Bonuses and Supplements",
    position_ka: "პრემია-დანამატები",
    val2012: "მაღალი / დაურეგულირებელი",
    val2013_2024: "0 (აკრძალული პოლიტიკური პირებისთვის)",
    val2025: "ცვალებადი (აღდგა ადგილობრივად)",
    val2026: "ცვალებადი (აღდგა ადგილობრივად)",
    note_en: "Strictly banned for political officials from 2018-2023; restored for deputies.",
    note_ka: "2018-2023 წლებში აკრძალული იყო; აღდგა მოადგილეებისა და ადგილობრივი პირებისთვის."
  }
];

