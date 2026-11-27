export const vietnamData = {
  country: "Socialist Republic of Vietnam",
  capital: "Hanoi",
  currency: "Vietnamese Đồng (VND) / USD",
  metrics: {
    population: { label: "Population", value: "101.0 million", year: 2024, description: "Total resident population" },
    gdp: { label: "Gross Domestic Product", value: "$476 billion", year: 2024, description: "Nominal GDP in USD" },
    gdpPerCapita: { label: "GDP per Capita", value: "$4,700", year: 2024, description: "Nominal GDP per person" },
    gdpGrowth: { label: "GDP Growth", value: "7.1%", year: 2024, description: "Annual real GDP growth rate" },
    unemployment: { label: "Unemployment Rate", value: "2.24%", year: 2024, description: "National labor force unemployment" },
    lifeExpectancy: { label: "Life Expectancy", value: "74.7 years", year: 2024, description: "Average at birth" },
    literacy: { label: "Literacy Rate", value: "95.8%", year: 2024, description: "Population aged 15 and over" },
    internetUsers: { label: "Internet Users", value: "78.1%", year: 2024, description: "Share of total population" },
    urbanShare: { label: "Urban Population", value: "38.6%", year: 2024, description: "Share living in urban areas" },
    exports: { label: "Total Exports", value: "$405 billion", year: 2024, description: "Total merchandise exports" }
  },
  yearlySeries: [
    { year: 2015, population: 92.7, gdpPerCapita: 2063 },
    { year: 2016, population: 93.6, gdpPerCapita: 2216 },
    { year: 2017, population: 94.6, gdpPerCapita: 2385 },
    { year: 2018, population: 95.5, gdpPerCapita: 2563 },
    { year: 2019, population: 96.5, gdpPerCapita: 2715 },
    { year: 2020, population: 97.5, gdpPerCapita: 2786 },
    { year: 2021, population: 98.3, gdpPerCapita: 3717 },
    { year: 2022, population: 99.2, gdpPerCapita: 4110 },
    { year: 2023, population: 100.3, gdpPerCapita: 4312 },
    { year: 2024, population: 101.0, gdpPerCapita: 4700 }
  ],
  regions: [
    { id: "red-river", name: "Red River Delta", vietnamese: "Đồng bằng sông Hồng", population: "23.5M", grdpPerCapita: "$5,300", keySectors: "Industry, High-tech, Services" },
    { id: "midlands", name: "Northern Midlands & Mountains", vietnamese: "Trung du và miền núi phía Bắc", population: "14.8M", grdpPerCapita: "$2,200", keySectors: "Hydropower, Mining, Agriculture" },
    { id: "central-coastal", name: "North Central & Central Coast", vietnamese: "Bắc Trung Bộ và duyên hải miền Trung", population: "21.1M", grdpPerCapita: "$3,100", keySectors: "Tourism, Fisheries, Heavy Industry" },
    { id: "central-highlands", name: "Central Highlands", vietnamese: "Tây Nguyên", population: "6.3M", grdpPerCapita: "$2,500", keySectors: "Coffee, Rubber, Renewable Energy" },
    { id: "southeast", name: "South East", vietnamese: "Đông Nam Bộ", population: "19.2M", grdpPerCapita: "$7,800", keySectors: "Finance, Manufacturing, Logistics" },
    { id: "mekong", name: "Mekong River Delta", vietnamese: "Đồng bằng sông Cửu Long", population: "18.1M", grdpPerCapita: "$3,000", keySectors: "Agriculture, Aquaculture, Food Processing" }
  ],
  sections: {
    overview: {
      title: "National Overview",
      subtitle: "Key macroeconomic and social indicators of Vietnam in 2024."
    },
    population: {
      title: "Population & Demographics",
      subtitle: "Demographic structure, growth trends, and urbanization."
    },
    economy: {
      title: "Economy & Trade",
      subtitle: "GDP growth, per capita income, exports, and economic structure."
    },
    health: {
      title: "Health & Welfare",
      subtitle: "Life expectancy, healthcare access, and social indicators."
    },
    education: {
      title: "Education & Literacy",
      subtitle: "Literacy rates, educational attainment, and workforce skills."
    },
    regions: {
      title: "Regional Statistics",
      subtitle: "Economic and demographic breakdown across the six economic regions."
    }
  }
};
