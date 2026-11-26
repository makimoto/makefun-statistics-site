// JAPAN IN NUMBERS — Nippon Data Atlas
// SINGLE SOURCE OF TRUTH: every number rendered anywhere on this site comes
// from this module. Views never hard-code a statistic; they read DATA here.
// Figures are real, from Japanese official statistics, verified 2026-11-26
// against the publishers named in DATA.sources.

export const DATA = {
  headline: {
    population2024: 123802, populationChange: -550, populationChangePct: -0.44,
    share65: 29.3, share014: 11.2, share75: 16.8,
    births2024: 686061, deaths2024: 1605298, tfr2024: 1.15,
    foreignResidents: 3506, japaneseNationals: 120296,
    gdp2024: 609, unemployment2024: 2.5, cpi2024: 2.7,
    lifeMen: 81.09, lifeWomen: 87.14,
    landArea: 377975, forestShare: 67,
    households2020: 55830154, population2020: 126146099,
  },
  populationSeries: [
    { year: 1920, pop: 55963, census: true }, { year: 1950, pop: 83200, census: true },
    { year: 1970, pop: 104665, census: true }, { year: 2000, pop: 126926, census: true },
    { year: 2010, pop: 128057, census: true }, { year: 2015, pop: 127095, census: true },
    { year: 2020, pop: 126146, census: true }, { year: 2021, pop: 125502, census: false },
    { year: 2022, pop: 124947, census: false }, { year: 2023, pop: 124352, census: false },
    { year: 2024, pop: 123802, census: false },
  ],
  ageShares: {
    1970: { y: 24.0, w: 68.9, o: 7.1 },
    2000: { y: 14.6, w: 68.1, o: 17.4 },
    2024: { y: 11.2, w: 59.6, o: 29.3 },
  },
  ageCounts2024: { y: 13830, w: 73728, o: 36243, o75: 20777 },
  vitals: [
    { year: 2024, births: 686061, deaths: 1605298, natural: -919237, tfr: 1.15 },
    { year: 2023, births: 727288, deaths: 1576016, natural: -848728, tfr: 1.20 },
  ],
  gdpSeries: [
    { year: 2015, gdp: 538 }, { year: 2019, gdp: 562 }, { year: 2020, gdp: 539 },
    { year: 2021, gdp: 551 }, { year: 2022, gdp: 567 }, { year: 2023, gdp: 592 },
    { year: 2024, gdp: 609 },
  ],
  prefectures: [
    ["Hokkaido", "Hokkaido", 5224614], ["Aomori", "Tohoku", 1237984], ["Iwate", "Tohoku", 1210534],
    ["Miyagi", "Tohoku", 2301996], ["Akita", "Tohoku", 959502], ["Yamagata", "Tohoku", 1068027],
    ["Fukushima", "Tohoku", 1833152], ["Ibaraki", "Kanto", 2867009], ["Tochigi", "Kanto", 1933146],
    ["Gunma", "Kanto", 1939110], ["Saitama", "Kanto", 7344765], ["Chiba", "Kanto", 6284480],
    ["Tokyo", "Kanto", 14047594], ["Kanagawa", "Kanto", 9237337], ["Niigata", "Chubu", 2201272],
    ["Toyama", "Chubu", 1034814], ["Ishikawa", "Chubu", 1132526], ["Fukui", "Chubu", 766863],
    ["Yamanashi", "Chubu", 809974], ["Nagano", "Chubu", 2048011], ["Gifu", "Chubu", 1978742],
    ["Shizuoka", "Chubu", 3633202], ["Aichi", "Chubu", 7542415], ["Mie", "Kansai", 1770254],
    ["Shiga", "Kansai", 1413610], ["Kyoto", "Kansai", 2578087], ["Osaka", "Kansai", 8837685],
    ["Hyogo", "Kansai", 5465002], ["Nara", "Kansai", 1324473], ["Wakayama", "Kansai", 922584],
    ["Tottori", "Chugoku", 553407], ["Shimane", "Chugoku", 671126], ["Okayama", "Chugoku", 1888432],
    ["Hiroshima", "Chugoku", 2799702], ["Yamaguchi", "Chugoku", 1342059], ["Tokushima", "Shikoku", 719559],
    ["Kagawa", "Shikoku", 950244], ["Ehime", "Shikoku", 1334841], ["Kochi", "Shikoku", 691527],
    ["Fukuoka", "Kyushu", 5135214], ["Saga", "Kyushu", 811442], ["Nagasaki", "Kyushu", 1312317],
    ["Kumamoto", "Kyushu", 1738301], ["Oita", "Kyushu", 1123852], ["Miyazaki", "Kyushu", 1069576],
    ["Kagoshima", "Kyushu", 1588256], ["Okinawa", "Kyushu", 1467480],
  ].map(([name, region, pop]) => ({ name, region, pop, share: +(pop / 126146099 * 100).toFixed(2) })),
  stories: [
    { title: "Births fall below 700,000", body: "686,061 babies were born in 2024 — the first year under 700,000 — while deaths hit a record 1,605,298. Japan shrank naturally by 919,237 people in one year.", tag: "Vital statistics 2024" },
    { title: "A record-old population", body: "29.3% of residents are 65 or older — a record high — and 16.8% are 75 or older. In 1970 the 65+ share was just 7.1%.", tag: "Population estimates 2024" },
    { title: "Record foreign residents", body: "3,506 thousand foreign residents lived in Japan as of October 2024, a record high, even as the Japanese-national population fell to 120,296 thousand.", tag: "Population estimates 2024" },
    { title: "Fourteen years of decline", body: "Total population has fallen every year since 2011. The 2024 total, 123,802 thousand, is 4,255 thousand below the 2010 census peak of 128,057 thousand.", tag: "Population estimates 2024" },
  ],
  sources: [
    ["Population estimates, Oct 2024", "Statistics Bureau, MIC", "Total 123,802k; age shares; Japanese / foreign split"],
    ["Population Census 2020", "Statistics Bureau, MIC", "National total 126,146,099; households 55,830,154; all 47 prefectures"],
    ["Vital Statistics 2024 (preliminary)", "Ministry of Health, Labour and Welfare", "Births 686,061; deaths 1,605,298; TFR 1.15"],
    ["Abridged Life Tables 2023", "MHLW", "Life expectancy: men 81.09, women 87.14 years"],
    ["National Accounts (SNA) 2024", "Cabinet Office", "Nominal GDP about 609 trillion yen (series rounded)"],
    ["Labour Force Survey & CPI 2024", "Statistics Bureau, MIC", "Unemployment 2.5% average; CPI +2.7% YoY"],
    ["Land area", "Geospatial Information Authority", "377,975 km2; forest about 67% of land"],
  ],
};
export const fmt = (n) => n.toLocaleString("en-US");
