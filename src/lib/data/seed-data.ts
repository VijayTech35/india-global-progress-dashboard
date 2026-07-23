export type CategoryData = {
  name: string;
  slug: string;
  icon: string;
  description: string;
};

export type IndicatorData = {
  name: string;
  slug: string;
  categorySlug: string;
  sourceOrg: string;
  sourceUrl: string;
  methodology: string;
  unit: string;
  description: string;
  higherIsBetter: boolean;
};

export type CountryData = {
  name: string;
  code: string;
  region: string;
  flag: string;
};

export type IndicatorValueData = {
  indicatorSlug: string;
  countryCode: string;
  rank: number | null;
  score: number | null;
  year: number;
  confidence: string;
  lastUpdated: string;
  notes: string;
};

export const categories: CategoryData[] = [
  { name: "Economy", slug: "economy", icon: "TrendingUp", description: "Economic performance, competitiveness, and financial indicators" },
  { name: "Society", slug: "society", icon: "Users", description: "Human development, quality of life, and social progress" },
  { name: "Governance", slug: "governance", icon: "Landmark", description: "Rule of law, corruption, democracy, and government effectiveness" },
  { name: "Technology & Innovation", slug: "technology", icon: "Cpu", description: "Digital readiness, innovation capacity, and technology infrastructure" },
  { name: "Education", slug: "education", icon: "GraduationCap", description: "Education quality, enrollment, and skills development" },
  { name: "Healthcare", slug: "healthcare", icon: "HeartPulse", description: "Health outcomes, access, and healthcare system performance" },
  { name: "Environment", slug: "environment", icon: "Leaf", description: "Environmental performance, climate action, and sustainability" },
  { name: "Safety", slug: "safety", icon: "Shield", description: "Peace, crime, and disaster risk indicators" },
  { name: "Equality", slug: "equality", icon: "Scale", description: "Gender equality, income distribution, and social equity" },
  { name: "Digital Government", slug: "digital-government", icon: "Globe", description: "E-government maturity, data openness, and digital services" },
];

export const countries: CountryData[] = [
  { name: "India", code: "IN", region: "South Asia", flag: "🇮🇳" },
  { name: "United States", code: "US", region: "North America", flag: "🇺🇸" },
  { name: "China", code: "CN", region: "East Asia", flag: "🇨🇳" },
  { name: "Japan", code: "JP", region: "East Asia", flag: "🇯🇵" },
  { name: "Germany", code: "DE", region: "Europe", flag: "🇩🇪" },
  { name: "United Kingdom", code: "GB", region: "Europe", flag: "🇬🇧" },
  { name: "France", code: "FR", region: "Europe", flag: "🇫🇷" },
  { name: "Brazil", code: "BR", region: "South America", flag: "🇧🇷" },
  { name: "South Korea", code: "KR", region: "East Asia", flag: "🇰🇷" },
  { name: "Australia", code: "AU", region: "Oceania", flag: "🇦🇺" },
  { name: "Canada", code: "CA", region: "North America", flag: "🇨🇦" },
  { name: "Singapore", code: "SG", region: "Southeast Asia", flag: "🇸🇬" },
  { name: "UAE", code: "AE", region: "Middle East", flag: "🇦🇪" },
  { name: "Indonesia", code: "ID", region: "Southeast Asia", flag: "🇮🇩" },
  { name: "Nigeria", code: "NG", region: "Africa", flag: "🇳🇬" },
  { name: "South Africa", code: "ZA", region: "Africa", flag: "🇿🇦" },
  { name: "Bangladesh", code: "BD", region: "South Asia", flag: "🇧🇩" },
  { name: "Mexico", code: "MX", region: "North America", flag: "🇲🇽" },
  { name: "Saudi Arabia", code: "SA", region: "Middle East", flag: "🇸🇦" },
  { name: "Nepal", code: "NP", region: "South Asia", flag: "🇳🇵" },
  { name: "Sri Lanka", code: "LK", region: "South Asia", flag: "🇱🇰" },
  { name: "Norway", code: "NO", region: "Europe", flag: "🇳🇴" },
  { name: "Switzerland", code: "CH", region: "Europe", flag: "🇨🇭" },
  { name: "Denmark", code: "DK", region: "Europe", flag: "🇩🇰" },
  { name: "Sweden", code: "SE", region: "Europe", flag: "🇸🇪" },
  { name: "Finland", code: "FI", region: "Europe", flag: "🇫🇮" },
  { name: "Israel", code: "IL", region: "Middle East", flag: "🇮🇱" },
  { name: "Russia", code: "RU", region: "Europe/Asia", flag: "🇷🇺" },
  { name: "Turkey", code: "TR", region: "Europe/Asia", flag: "🇹🇷" },
  { name: "Italy", code: "IT", region: "Europe", flag: "🇮🇹" },
];

export const indicators: IndicatorData[] = [
  // Economy
  { name: "GDP Rank (Nominal)", slug: "gdp-nominal", categorySlug: "economy", sourceOrg: "IMF", sourceUrl: "https://www.imf.org/en/Publications/WEO", methodology: "Gross Domestic Product at current market prices, ranked among all UN member states.", unit: "rank", description: "India's nominal GDP position among world economies.", higherIsBetter: true },
  { name: "GDP (PPP) Rank", slug: "gdp-ppp", categorySlug: "economy", sourceOrg: "IMF", sourceUrl: "https://www.imf.org/en/Publications/WEO", methodology: "GDP adjusted for purchasing power parity, reflecting relative cost of living.", unit: "rank", description: "India's GDP rank when adjusted for purchasing power parity.", higherIsBetter: true },
  { name: "GDP per Capita", slug: "gdp-per-capita", categorySlug: "economy", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/NY.GDP.PCAP.CD", methodology: "GDP divided by midyear population, current US dollars.", unit: "USD", description: "Economic output per person in India.", higherIsBetter: true },
  { name: "GDP Growth Rate", slug: "gdp-growth", categorySlug: "economy", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG", methodology: "Annual percentage growth rate of GDP at constant prices.", unit: "%", description: "India's annual economic growth rate.", higherIsBetter: true },
  { name: "Inflation Rate", slug: "inflation", categorySlug: "economy", sourceOrg: "IMF", sourceUrl: "https://www.imf.org/en/Publications/WEO", methodology: "Consumer price index, annual percentage change.", unit: "%", description: "Rate of price level increase in India.", higherIsBetter: false },
  { name: "Global Competitiveness Index", slug: "gci", categorySlug: "economy", sourceOrg: "World Economic Forum", sourceUrl: "https://www.weforum.org/reports/the-global-competitiveness-report-2024", methodology: "12-pillar competitiveness framework assessing productivity and long-term economic growth potential.", unit: "score", description: "India's overall competitiveness score from the WEF.", higherIsBetter: true },
  { name: "Ease of Doing Business", slug: "ease-of-doing-business", categorySlug: "economy", sourceOrg: "World Bank", sourceUrl: "https://archive.org/details/doing-business-archive", methodology: "Regulatory environment for starting and operating a local firm (discontinued 2021).", unit: "rank", description: "India's ranking in the now-archived Ease of Doing Business index.", higherIsBetter: true },
  { name: "Economic Freedom Index", slug: "economic-freedom", categorySlug: "economy", sourceOrg: "Heritage Foundation", sourceUrl: "https://www.heritage.org/index/", methodology: "12 quantitative and qualitative factors measuring economic freedom across 4 pillars.", unit: "score", description: "India's economic freedom score from The Heritage Foundation.", higherIsBetter: true },
  { name: "Logistics Performance Index", slug: "lpi", categorySlug: "economy", sourceOrg: "World Bank", sourceUrl: "https://lpi.worldbank.org/", methodology: "Assessment of logistics performance across 6 dimensions: customs, infrastructure, tracking, timeliness.", unit: "rank", description: "India's logistics performance ranking globally.", higherIsBetter: true },

  // Society
  { name: "Human Development Index (HDI)", slug: "hdi", categorySlug: "society", sourceOrg: "UNDP", sourceUrl: "https://hdr.undp.org/data-center/country-insights#/ranks", methodology: "Composite index of life expectancy, education, and per capita income.", unit: "score", description: "India's composite human development score.", higherIsBetter: true },
  { name: "World Happiness Report", slug: "happiness", categorySlug: "society", sourceOrg: "UN Sustainable Development Solutions Network", sourceUrl: "https://worldhappiness.report/", methodology: "Life evaluations based on GDP, social support, life expectancy, freedom, generosity, and corruption perceptions.", unit: "rank", description: "India's ranking in the global happiness survey.", higherIsBetter: true },
  { name: "Social Progress Index", slug: "social-progress", categorySlug: "society", sourceOrg: "Social Progress Imperative", sourceUrl: "https://www.socialprogress.org/", methodology: "Measures social and environmental outcomes independently of economic indicators across 3 dimensions.", unit: "score", description: "India's social progress score.", higherIsBetter: true },
  { name: "Multidimensional Poverty Index", slug: "mpi", categorySlug: "society", sourceOrg: "UNDP / OPHI", sourceUrl: "https://hdr.undp.org/content/multidimensional-poverty-index-mpi", methodology: "Measures acute poverty across health, education, and living standards simultaneously.", unit: "%", description: "Percentage of India's population in multidimensional poverty.", higherIsBetter: false },
  { name: "Quality of Life Index", slug: "quality-of-life", categorySlug: "society", sourceOrg: "Numbeo", sourceUrl: "https://www.numbeo.com/quality-of-life/rankings.jsp", methodology: "Composite of purchasing power, safety, health care, cost of living, property price to income ratio, commute time, pollution, and climate.", unit: "rank", description: "India's quality of life ranking on Numbeo.", higherIsBetter: true },
  { name: "Urbanization Rate", slug: "urbanization", categorySlug: "society", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SP.URB.TOTL.IN.ZS", methodology: "Population living in urban areas as percentage of total population.", unit: "%", description: "Percentage of India's population living in urban areas.", higherIsBetter: true },

  // Governance
  { name: "Corruption Perceptions Index", slug: "cpi", categorySlug: "governance", sourceOrg: "Transparency International", sourceUrl: "https://www.transparency.org/en/cpi", methodology: "Composite index drawing on 13 surveys and expert assessments of public sector corruption.", unit: "rank", description: "India's ranking in perceived public sector corruption.", higherIsBetter: true },
  { name: "Democracy Index", slug: "democracy", categorySlug: "governance", sourceOrg: "Economist Intelligence Unit", sourceUrl: "https://www.eiu.com/n/campaigns/democracy-index-2024/", methodology: "Measures democratic health across 5 categories: electoral process, political participation, civil liberties, functioning of government, political culture.", unit: "rank", description: "India's democracy score from the EIU.", higherIsBetter: true },
  { name: "Press Freedom Index", slug: "press-freedom", categorySlug: "governance", sourceOrg: "Reporters Without Borders", sourceUrl: "https://rsf.org/ranking", methodology: "Measures press freedom across 8 indicators: pluralism, media independence, self-censorship, legislative framework, transparency, infrastructure, abuses, and impunity.", unit: "rank", description: "India's press freedom ranking from RSF.", higherIsBetter: true },
  { name: "Rule of Law Index", slug: "rule-of-law", categorySlug: "governance", sourceOrg: "World Justice Project", sourceUrl: "https://worldjusticeproject.org/rule-of-law-index/global", methodology: "Measures rule of law across 8 factors: constraints on government power, open government, fundamental rights, order and security, regulatory enforcement, civil justice, criminal justice, informal justice.", unit: "rank", description: "India's rule of law ranking from WJP.", higherIsBetter: true },
  { name: "Government Effectiveness", slug: "govt-effectiveness", categorySlug: "governance", sourceOrg: "World Bank", sourceUrl: "https://info.worldbank.org/governance/wgi/", methodology: "Perceptions of the quality of public services, civil service, and policy formulation and implementation.", unit: "score", description: "World Bank governance indicator for government effectiveness.", higherIsBetter: true },
  { name: "Political Stability Index", slug: "political-stability", categorySlug: "governance", sourceOrg: "World Bank", sourceUrl: "https://info.worldbank.org/governance/wgi/", methodology: "Probability of politically motivated violence including terrorism.", unit: "score", description: "World Bank indicator for political stability and absence of violence.", higherIsBetter: true },
  { name: "Open Budget Index", slug: "open-budget", categorySlug: "governance", sourceOrg: "International Budget Partnership", sourceUrl: "https://www.internationalbudget.org/country/india/", methodology: "Measures budget transparency and public participation across 109 questions.", unit: "score", description: "India's budget transparency score.", higherIsBetter: true },

  // Technology & Innovation
  { name: "Global Innovation Index", slug: "gii", categorySlug: "technology", sourceOrg: "World Intellectual Property Organization", sourceUrl: "https://www.wipo.int/global_innovation_index/en/", methodology: "Innovation inputs (institutions, human capital, infrastructure, market sophistication, business sophistication) and outputs (knowledge, technology, creative outputs).", unit: "rank", description: "India's ranking in the Global Innovation Index.", higherIsBetter: true },
  { name: "AI Readiness Index", slug: "ai-readiness", categorySlug: "technology", sourceOrg: "Oxford Insights", sourceUrl: "https://www.oxfordinsights.com/government-ai-readiness-index-2024", methodology: "Measures government capacity and readiness to deploy AI across 3 pillars: government tech capacity, data availability, and existing ecosystem.", unit: "rank", description: "India's AI readiness ranking from Oxford Insights.", higherIsBetter: true },
  { name: "Network Readiness Index", slug: "nri", categorySlug: "technology", sourceOrg: "Portulans Institute", sourceUrl: "https://networkreadinessindex.org/", methodology: "Measures network readiness across technology, people, governance, and impact dimensions.", unit: "rank", description: "India's network readiness ranking.", higherIsBetter: true },
  { name: "Global Cybersecurity Index", slug: "cybersecurity", categorySlug: "technology", sourceOrg: "ITU", sourceUrl: "https://www.itu.int/en/ITU-D/Regional-Presentation/Asia-Pacific/Pages/Events/2024/Global-Cybersecurity-Index.aspx", methodology: "Measures cybersecurity commitment across 5 pillars: legal, technical, organizational, capacity building, and cooperation.", unit: "rank", description: "India's cybersecurity preparedness ranking.", higherIsBetter: true },
  { name: "Internet Penetration", slug: "internet-penetration", categorySlug: "technology", sourceOrg: "ITU", sourceUrl: "https://www.itu.int/en/ITU-D/Statistics/Pages/default.aspx", methodology: "Percentage of population using the internet.", unit: "%", description: "Percentage of Indians with internet access.", higherIsBetter: true },
  { name: "R&D Expenditure", slug: "rnd-expenditure", categorySlug: "technology", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/GB.XPD.RSDV.GD.ZS", methodology: "Gross domestic expenditure on R&D as percentage of GDP.", unit: "%", description: "India's R&D spending as a share of GDP.", higherIsBetter: true },
  { name: "Patents per Million", slug: "patents", categorySlug: "technology", sourceOrg: "WIPO", sourceUrl: "https://www.wipo.int/ipstats/en/", methodology: "Patent applications filed per million population.", unit: "count", description: "India's patent applications per million population.", higherIsBetter: true },

  // Education
  { name: "Education Index", slug: "education-index", categorySlug: "education", sourceOrg: "UNDP", sourceUrl: "https://hdr.undp.org/", methodology: "Mean years of schooling and expected years of schooling combined.", unit: "score", description: "India's education index from the HDI.", higherIsBetter: true },
  { name: "Literacy Rate", slug: "literacy-rate", categorySlug: "education", sourceOrg: "UNESCO", sourceUrl: "https://uis.unesco.org/en/country/in", methodology: "Percentage of population aged 15+ who can read and write.", unit: "%", description: "India's adult literacy rate.", higherIsBetter: true },
  { name: "School Enrollment Rate", slug: "school-enrollment", categorySlug: "education", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SE.ENR.TERT.FM.ZS", methodology: "Gross enrollment ratio across primary, secondary, and tertiary levels.", unit: "%", description: "India's school enrollment ratios.", higherIsBetter: true },
  { name: "QS World University Rankings", slug: "qs-rankings", categorySlug: "education", sourceOrg: "QS Quacquarelli Symonds", sourceUrl: "https://www.topuniversities.com/world-university-rankings", methodology: "Rankings based on academic reputation, employer reputation, faculty/student ratio, citations per faculty, international faculty and students.", unit: "rank", description: "Rank of India's best university in QS World Rankings.", higherIsBetter: true },
  { name: "Global Skills Index", slug: "global-skills", categorySlug: "education", sourceOrg: "Coursera", sourceUrl: "https://www.coursera.org/skills-index", methodology: "Measures skill proficiency across data science, technology, business, and personal development.", unit: "rank", description: "India's skills proficiency ranking.", higherIsBetter: true },

  // Healthcare
  { name: "Healthcare Index", slug: "healthcare-index", categorySlug: "healthcare", sourceOrg: "Numbeo", sourceUrl: "https://www.numbeo.com/health-care/rankings.jsp", methodology: "Measures healthcare satisfaction, cost, skill and competency of doctors, speed of service, and availability.", unit: "rank", description: "India's healthcare quality ranking on Numbeo.", higherIsBetter: true },
  { name: "Universal Health Coverage Index", slug: "uhc-index", categorySlug: "healthcare", sourceOrg: "WHO", sourceUrl: "https://www.who.int/data/gho/data/themes/topics/universal-health-coverage", methodology: "Index of service coverage and health workforce density relative to the minimum threshold needed for UHC.", unit: "score", description: "India's UHC service coverage index.", higherIsBetter: true },
  { name: "Life Expectancy", slug: "life-expectancy", categorySlug: "healthcare", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SP.DYN.LE00.IN", methodology: "Average number of years a newborn is expected to live if current mortality rates continue.", unit: "years", description: "India's average life expectancy at birth.", higherIsBetter: true },
  { name: "Infant Mortality Rate", slug: "infant-mortality", categorySlug: "healthcare", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SP.DYN.IMRT.IN", methodology: "Number of deaths of infants under one year old per 1,000 live births.", unit: "per 1000", description: "India's infant mortality rate.", higherIsBetter: false },
  { name: "Maternal Mortality Ratio", slug: "maternal-mortality", categorySlug: "healthcare", sourceOrg: "WHO", sourceUrl: "https://www.who.int/data/gho/data/indicators/indicator-details/GHO/maternal-mortality-ratio-(-per-100-000-live-births-)", methodology: "Annual number of female deaths per 100,000 live births from pregnancy-related causes.", unit: "per 100k", description: "India's maternal mortality ratio.", higherIsBetter: false },
  { name: "Physicians per 1,000", slug: "physicians", categorySlug: "healthcare", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SH.MED.PHYS.ZS", methodology: "Medical doctors per 1,000 population.", unit: "per 1000", description: "Number of physicians per 1,000 people in India.", higherIsBetter: true },
  { name: "Hospital Beds per 1,000", slug: "hospital-beds", categorySlug: "healthcare", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SH.MED.BEDS.ZS", methodology: "Hospital beds per 1,000 population.", unit: "per 1000", description: "Number of hospital beds available per 1,000 people in India.", higherIsBetter: true },

  // Environment
  { name: "Environmental Performance Index", slug: "epi", categorySlug: "environment", sourceOrg: "Yale / Columbia University", sourceUrl: "https://epi.yale.edu/", methodology: "Measures environmental health and ecosystem vitality across 58 indicators in 11 categories.", unit: "rank", description: "India's environmental performance ranking from Yale/Columbia.", higherIsBetter: true },
  { name: "Climate Change Performance Index", slug: "ccpi", categorySlug: "environment", sourceOrg: "Germanwatch", sourceUrl: "https://www.germanwatch.org/en/ccpi", methodology: "Measures climate protection performance across GHG emissions, renewable energy, energy use, and climate policy.", unit: "rank", description: "India's climate change performance ranking.", higherIsBetter: true },
  { name: "CO2 Emissions per Capita", slug: "co2-per-capita", categorySlug: "environment", sourceOrg: "Our World in Data", sourceUrl: "https://ourworldindata.org/co2-emissions", methodology: "Annual metric tons of CO2 emitted per person.", unit: "tons", description: "India's per capita CO2 emissions.", higherIsBetter: false },
  { name: "Renewable Energy Share", slug: "renewable-share", categorySlug: "environment", sourceOrg: "IRENA", sourceUrl: "https://www.irena.org/Data/View-data-by-topic/Capacity-and-Generation/Share-of-Renewables", methodology: "Share of renewable energy in total final energy consumption.", unit: "%", description: "Percentage of India's energy from renewable sources.", higherIsBetter: true },
  { name: "Forest Cover", slug: "forest-cover", categorySlug: "environment", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/AG.LND.FRST.ZS", methodology: "Forest area as percentage of total land area.", unit: "%", description: "India's forest cover as a percentage of land area.", higherIsBetter: true },
  { name: "SDG Index Score", slug: "sdg-score", categorySlug: "environment", sourceOrg: "Sachs et al.", sourceUrl: "https://dashboards.sdgindex.org/rankings", methodology: "Composite score measuring progress toward all 17 Sustainable Development Goals.", unit: "score", description: "India's overall SDG achievement score.", higherIsBetter: true },
  { name: "Air Quality Ranking", slug: "air-quality", categorySlug: "environment", sourceOrg: "IQAir", sourceUrl: "https://www.iqair.com/world-most-polluted-cities", methodology: "Based on population-weighted average annual PM2.5 exposure across cities.", unit: "rank", description: "India's air quality ranking relative to other countries.", higherIsBetter: true },

  // Safety
  { name: "Global Peace Index", slug: "gpi", categorySlug: "safety", sourceOrg: "Institute for Economics & Peace", sourceUrl: "https://www.economicsandpeace.org/global-peace-index/", methodology: "Measures peace across 23 qualitative and quantitative indicators: ongoing conflict, societal safety, and militarisation.", unit: "rank", description: "India's ranking in the Global Peace Index.", higherIsBetter: true },
  { name: "Crime Index", slug: "crime-index", categorySlug: "safety", sourceOrg: "Numbeo", sourceUrl: "https://www.numbeo.com/crime/rankings.jsp", methodology: "Composite measure of crime levels based on user surveys.", unit: "rank", description: "India's crime level ranking on Numbeo.", higherIsBetter: true },
  { name: "Terrorism Index", slug: "terrorism-index", categorySlug: "safety", sourceOrg: "Institute for Economics & Peace", sourceUrl: "https://www.economicsandpeace.org/global-terrorism-index/", methodology: "Measures the impact of terrorism across incidents, fatalities, injuries, and property damage.", unit: "rank", description: "India's terrorism impact ranking.", higherIsBetter: true },
  { name: "Road Safety Ranking", slug: "road-safety", categorySlug: "safety", sourceOrg: "WHO", sourceUrl: "https://www.who.int/teams/social-determinants-of-health/demographic-change-and-healthy-ageing/road-safety", methodology: "Road traffic death rates per 100,000 population.", unit: "rank", description: "India's road safety ranking globally.", higherIsBetter: true },

  // Equality
  { name: "Global Gender Gap Index", slug: "gender-gap", categorySlug: "equality", sourceOrg: "World Economic Forum", sourceUrl: "https://www.weforum.org/reports/global-gender-gap-report-2024", methodology: "Measures gender parity across economic participation, educational attainment, health, and political empowerment.", unit: "rank", description: "India's gender gap ranking from WEF.", higherIsBetter: true },
  { name: "Gender Inequality Index", slug: "gii", categorySlug: "equality", sourceOrg: "UNDP", sourceUrl: "https://hdr.undp.org/data-center/country-insights#/ranks", methodology: "Measures reproductive health, empowerment, and labour market participation disparities.", unit: "rank", description: "India's gender inequality ranking from UNDP.", higherIsBetter: true },
  { name: "Gini Coefficient", slug: "gini", categorySlug: "equality", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SI.POV.GINI", methodology: "Measure of income inequality where 0 = perfect equality and 100 = perfect inequality.", unit: "score", description: "India's income inequality coefficient.", higherIsBetter: false },
  { name: "Female Labour Force Participation", slug: "flfp", categorySlug: "equality", sourceOrg: "World Bank", sourceUrl: "https://data.worldbank.org/indicator/SL.TLF.CACT.FE.ZS", methodology: "Proportion of female population ages 15+ that is economically active.", unit: "%", description: "India's female labour force participation rate.", higherIsBetter: true },

  // Digital Government
  { name: "E-Government Development Index", slug: "egdi", categorySlug: "digital-government", sourceOrg: "United Nations", sourceUrl: "https://publicadministration.un.org/egovkb/", methodology: "Measures online service delivery, telecommunications infrastructure, and human capital.", unit: "rank", description: "India's e-government development ranking from UN.", higherIsBetter: true },
  { name: "E-Participation Index", slug: "eparticipation", categorySlug: "digital-government", sourceOrg: "United Nations", sourceUrl: "https://publicadministration.un.org/egovkb/", methodology: "Measures online engagement between citizens and government: e-information, e-consultation, and e-decision-making.", unit: "rank", description: "India's e-participation ranking from UN.", higherIsBetter: true },
  { name: "GovTech Maturity Index", slug: "govtech", categorySlug: "digital-government", sourceOrg: "World Bank", sourceUrl: "https://govtech.worldbank.org/", methodology: "Assessment of GovTech systems across core systems, digital citizen services, data governance, and digital society.", unit: "rank", description: "India's GovTech maturity ranking.", higherIsBetter: true },
  { name: "Open Data Inventory", slug: "odin", categorySlug: "digital-government", sourceOrg: "Open Data Watch", sourceUrl: "https://opendatawatch.com/publications/open-data-inventory/", methodology: "Assesses coverage and openness of official statistics across 22 categories.", unit: "rank", description: "India's open data availability ranking.", higherIsBetter: true },
];

export const indicatorValues: IndicatorValueData[] = [
  // Economy - GDP Nominal Rank
  { indicatorSlug: "gdp-nominal", countryCode: "IN", rank: 5, score: 3937, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF World Economic Outlook, April 2025" },
  { indicatorSlug: "gdp-nominal", countryCode: "US", rank: 1, score: 28780, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "CN", rank: 2, score: 19220, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "JP", rank: 4, score: 4210, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "DE", rank: 3, score: 4590, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "BR", rank: 9, score: 2330, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "GB", rank: 6, score: 3590, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "FR", rank: 7, score: 3130, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "IT", rank: 8, score: 2380, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "CA", rank: 10, score: 2240, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "KR", rank: 13, score: 1820, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "AU", rank: 14, score: 1800, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-nominal", countryCode: "RU", rank: 11, score: 2190, year: 2025, confidence: "estimated", lastUpdated: "Apr 2025", notes: "IMF WEO estimate" },
  { indicatorSlug: "gdp-nominal", countryCode: "MX", rank: 12, score: 1940, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },

  // GDP PPP
  { indicatorSlug: "gdp-ppp", countryCode: "IN", rank: 3, score: 14800, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO, PPP basis" },
  { indicatorSlug: "gdp-ppp", countryCode: "US", rank: 1, score: 28780, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-ppp", countryCode: "CN", rank: 2, score: 35290, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },

  // GDP per Capita
  { indicatorSlug: "gdp-per-capita", countryCode: "IN", rank: 139, score: 2730, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank, current USD" },
  { indicatorSlug: "gdp-per-capita", countryCode: "US", rank: 10, score: 85400, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "CN", rank: 75, score: 12700, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "JP", rank: 30, score: 33800, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "DE", rank: 17, score: 52800, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "NO", rank: 7, score: 94700, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "CH", rank: 4, score: 105800, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "SG", rank: 5, score: 102700, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "GB", rank: 22, score: 46500, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },
  { indicatorSlug: "gdp-per-capita", countryCode: "BD", rank: 134, score: 2870, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "World Bank" },

  // GDP Growth Rate
  { indicatorSlug: "gdp-growth", countryCode: "IN", rank: 1, score: 6.5, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO projection" },
  { indicatorSlug: "gdp-growth", countryCode: "US", rank: 15, score: 2.1, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-growth", countryCode: "CN", rank: 8, score: 4.6, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-growth", countryCode: "BR", rank: 5, score: 2.8, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-growth", countryCode: "DE", rank: 60, score: 0.3, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-growth", countryCode: "GB", rank: 20, score: 1.5, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "gdp-growth", countryCode: "JP", rank: 40, score: 1.1, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },

  // HDI
  { indicatorSlug: "hdi", countryCode: "IN", rank: 134, score: 0.644, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP Human Development Report 2024" },
  { indicatorSlug: "hdi", countryCode: "US", rank: 20, score: 0.927, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "hdi", countryCode: "CN", rank: 75, score: 0.788, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "hdi", countryCode: "NO", rank: 1, score: 0.966, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "hdi", countryCode: "CH", rank: 3, score: 0.962, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "hdi", countryCode: "GB", rank: 15, score: 0.940, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "hdi", countryCode: "BD", rank: 129, score: 0.670, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "hdi", countryCode: "JP", rank: 24, score: 0.920, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },

  // Happiness
  { indicatorSlug: "happiness", countryCode: "IN", rank: 118, score: 4.38, year: 2025, confidence: "official", lastUpdated: "Mar 2025", notes: "World Happiness Report 2025" },
  { indicatorSlug: "happiness", countryCode: "FI", rank: 1, score: 7.74, year: 2025, confidence: "official", lastUpdated: "Mar 2025", notes: "WHR 2025" },
  { indicatorSlug: "happiness", countryCode: "US", rank: 24, score: 6.75, year: 2025, confidence: "official", lastUpdated: "Mar 2025", notes: "WHR 2025" },
  { indicatorSlug: "happiness", countryCode: "NO", rank: 6, score: 7.34, year: 2025, confidence: "official", lastUpdated: "Mar 2025", notes: "WHR 2025" },
  { indicatorSlug: "happiness", countryCode: "CN", rank: 60, score: 5.97, year: 2025, confidence: "official", lastUpdated: "Mar 2025", notes: "WHR 2025" },

  // CPI (Corruption)
  { indicatorSlug: "cpi", countryCode: "IN", rank: 93, score: 38, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "Transparency International CPI 2024" },
  { indicatorSlug: "cpi", countryCode: "DK", rank: 1, score: 90, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "TI CPI 2024" },
  { indicatorSlug: "cpi", countryCode: "US", rank: 25, score: 69, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "TI CPI 2024" },
  { indicatorSlug: "cpi", countryCode: "CN", rank: 76, score: 43, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "TI CPI 2024" },
  { indicatorSlug: "cpi", countryCode: "SG", rank: 5, score: 83, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "TI CPI 2024" },
  { indicatorSlug: "cpi", countryCode: "JP", rank: 16, score: 73, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "TI CPI 2024" },

  // Press Freedom
  { indicatorSlug: "press-freedom", countryCode: "IN", rank: 151, score: 31.3, year: 2025, confidence: "official", lastUpdated: "May 2025", notes: "RSF World Press Freedom Index 2025" },
  { indicatorSlug: "press-freedom", countryCode: "NO", rank: 1, score: 92.6, year: 2025, confidence: "official", lastUpdated: "May 2025", notes: "RSF 2025" },
  { indicatorSlug: "press-freedom", countryCode: "US", rank: 55, score: 67.1, year: 2025, confidence: "official", lastUpdated: "May 2025", notes: "RSF 2025" },
  { indicatorSlug: "press-freedom", countryCode: "CN", rank: 172, score: 15.2, year: 2025, confidence: "official", lastUpdated: "May 2025", notes: "RSF 2025" },

  // Democracy Index
  { indicatorSlug: "democracy", countryCode: "IN", rank: 41, score: 6.41, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "EIU Democracy Index 2024" },
  { indicatorSlug: "democracy", countryCode: "NO", rank: 1, score: 9.81, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "EIU 2024" },
  { indicatorSlug: "democracy", countryCode: "US", rank: 29, score: 7.85, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "EIU 2024" },
  { indicatorSlug: "democracy", countryCode: "CN", rank: 145, score: 2.11, year: 2024, confidence: "official", lastUpdated: "Feb 2025", notes: "EIU 2024" },

  // GII (Innovation)
  { indicatorSlug: "gii", countryCode: "IN", rank: 39, score: 36.1, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "WIPO Global Innovation Index 2024" },
  { indicatorSlug: "gii", countryCode: "CH", rank: 1, score: 67.7, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "WIPO GII 2024" },
  { indicatorSlug: "gii", countryCode: "SE", rank: 2, score: 62.8, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "WIPO GII 2024" },
  { indicatorSlug: "gii", countryCode: "US", rank: 3, score: 61.4, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "WIPO GII 2024" },
  { indicatorSlug: "gii", countryCode: "GB", rank: 5, score: 56.6, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "WIPO GII 2024" },
  { indicatorSlug: "gii", countryCode: "CN", rank: 11, score: 48.5, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "WIPO GII 2024" },

  // AI Readiness
  { indicatorSlug: "ai-readiness", countryCode: "IN", rank: 36, score: 61.2, year: 2024, confidence: "official", lastUpdated: "Dec 2024", notes: "Oxford Insights Government AI Readiness Index 2024" },
  { indicatorSlug: "ai-readiness", countryCode: "US", rank: 1, score: 88.5, year: 2024, confidence: "official", lastUpdated: "Dec 2024", notes: "Oxford Insights 2024" },
  { indicatorSlug: "ai-readiness", countryCode: "SG", rank: 2, score: 83.1, year: 2024, confidence: "official", lastUpdated: "Dec 2024", notes: "Oxford Insights 2024" },
  { indicatorSlug: "ai-readiness", countryCode: "GB", rank: 4, score: 76.8, year: 2024, confidence: "official", lastUpdated: "Dec 2024", notes: "Oxford Insights 2024" },

  // Education Index
  { indicatorSlug: "education-index", countryCode: "IN", rank: 133, score: 0.504, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "education-index", countryCode: "US", rank: 5, score: 0.900, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },
  { indicatorSlug: "education-index", countryCode: "NO", rank: 2, score: 0.935, year: 2024, confidence: "official", lastUpdated: "Mar 2025", notes: "UNDP HDR 2024" },

  // Life Expectancy
  { indicatorSlug: "life-expectancy", countryCode: "IN", rank: 130, score: 70.8, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, latest available" },
  { indicatorSlug: "life-expectancy", countryCode: "JP", rank: 2, score: 84.6, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "life-expectancy", countryCode: "US", rank: 48, score: 77.5, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "life-expectancy", countryCode: "CH", rank: 4, score: 83.4, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "life-expectancy", countryCode: "CN", rank: 46, score: 77.6, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // Infant Mortality
  { indicatorSlug: "infant-mortality", countryCode: "IN", rank: 115, score: 25.5, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, per 1000 live births" },
  { indicatorSlug: "infant-mortality", countryCode: "JP", rank: 1, score: 1.7, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "infant-mortality", countryCode: "US", rank: 50, score: 5.4, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "infant-mortality", countryCode: "CN", rank: 55, score: 5.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "infant-mortality", countryCode: "BD", rank: 100, score: 23.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // UHC
  { indicatorSlug: "uhc-index", countryCode: "IN", rank: 110, score: 55, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WHO UHC Service Coverage Index" },
  { indicatorSlug: "uhc-index", countryCode: "US", rank: 25, score: 84, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WHO UHC" },
  { indicatorSlug: "uhc-index", countryCode: "JP", rank: 3, score: 93, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WHO UHC" },

  // Gender Gap
  { indicatorSlug: "gender-gap", countryCode: "IN", rank: 127, score: 0.641, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "WEF Global Gender Gap Report 2024" },
  { indicatorSlug: "gender-gap", countryCode: "FI", rank: 1, score: 0.875, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "WEF 2024" },
  { indicatorSlug: "gender-gap", countryCode: "US", rank: 43, score: 0.748, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "WEF 2024" },
  { indicatorSlug: "gender-gap", countryCode: "GB", rank: 16, score: 0.791, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "WEF 2024" },

  // EGDI
  { indicatorSlug: "egdi", countryCode: "IN", rank: 67, score: 0.657, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN E-Government Survey 2024" },
  { indicatorSlug: "egdi", countryCode: "US", rank: 12, score: 0.903, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN E-Gov 2024" },
  { indicatorSlug: "egdi", countryCode: "DK", rank: 1, score: 0.962, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN E-Gov 2024" },
  { indicatorSlug: "egdi", countryCode: "KR", rank: 2, score: 0.956, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN E-Gov 2024" },
  { indicatorSlug: "egdi", countryCode: "GB", rank: 5, score: 0.935, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN E-Gov 2024" },

  // GPI
  { indicatorSlug: "gpi", countryCode: "IN", rank: 112, score: 2.32, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "Global Peace Index 2024" },
  { indicatorSlug: "gpi", countryCode: "IS", rank: 1, score: 1.11, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "GPI 2024" },
  { indicatorSlug: "gpi", countryCode: "US", rank: 132, score: 2.53, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "GPI 2024" },

  // EPI
  { indicatorSlug: "epi", countryCode: "IN", rank: 176, score: 27.8, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "Yale EPI 2024" },
  { indicatorSlug: "epi", countryCode: "EE", rank: 1, score: 76.9, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "Yale EPI 2024" },
  { indicatorSlug: "epi", countryCode: "CH", rank: 3, score: 72.3, year: 2024, confidence: "official", lastUpdated: "Jun 2024", notes: "Yale EPI 2024" },

  // Internet Penetration
  { indicatorSlug: "internet-penetration", countryCode: "IN", rank: 120, score: 52.4, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU/World Bank" },
  { indicatorSlug: "internet-penetration", countryCode: "US", rank: 28, score: 92.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU" },
  { indicatorSlug: "internet-penetration", countryCode: "CN", rank: 78, score: 73.7, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU" },
  { indicatorSlug: "internet-penetration", countryCode: "DK", rank: 1, score: 99.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU" },

  // R&D Expenditure
  { indicatorSlug: "rnd-expenditure", countryCode: "IN", rank: 40, score: 0.65, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, % of GDP" },
  { indicatorSlug: "rnd-expenditure", countryCode: "IL", rank: 1, score: 5.56, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "rnd-expenditure", countryCode: "KR", rank: 2, score: 4.93, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "rnd-expenditure", countryCode: "US", rank: 8, score: 3.46, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "rnd-expenditure", countryCode: "CN", rank: 12, score: 2.43, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // Literacy Rate
  { indicatorSlug: "literacy-rate", countryCode: "IN", rank: 120, score: 77.7, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNESCO, adult literacy %" },
  { indicatorSlug: "literacy-rate", countryCode: "US", rank: 1, score: 99.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNESCO" },
  { indicatorSlug: "literacy-rate", countryCode: "JP", rank: 2, score: 99.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNESCO" },
  { indicatorSlug: "literacy-rate", countryCode: "CN", rank: 30, score: 97.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNESCO" },
  { indicatorSlug: "literacy-rate", countryCode: "BD", rank: 100, score: 75.6, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNESCO" },

  // E-Participation
  { indicatorSlug: "eparticipation", countryCode: "IN", rank: 69, score: 0.62, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN E-Participation Index 2024" },
  { indicatorSlug: "eparticipation", countryCode: "KR", rank: 1, score: 0.97, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN EPI 2024" },
  { indicatorSlug: "eparticipation", countryCode: "US", rank: 20, score: 0.78, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN EPI 2024" },
  { indicatorSlug: "eparticipation", countryCode: "DK", rank: 3, score: 0.91, year: 2024, confidence: "official", lastUpdated: "Sep 2024", notes: "UN EPI 2024" },

  // SDG Score
  { indicatorSlug: "sdg-score", countryCode: "IN", rank: 109, score: 63.4, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Sachs et al., SDG Index 2024" },
  { indicatorSlug: "sdg-score", countryCode: "FI", rank: 1, score: 86.4, year: 2024, confidence: "official", lastUpdated: "2024", notes: "SDG Index 2024" },
  { indicatorSlug: "sdg-score", countryCode: "SE", rank: 2, score: 85.7, year: 2024, confidence: "official", lastUpdated: "2024", notes: "SDG Index 2024" },
  { indicatorSlug: "sdg-score", countryCode: "US", rank: 40, score: 74.5, year: 2024, confidence: "official", lastUpdated: "2024", notes: "SDG Index 2024" },

  // Gini
  { indicatorSlug: "gini", countryCode: "IN", rank: 90, score: 35.7, year: 2022, confidence: "official", lastUpdated: "2023", notes: "World Bank" },
  { indicatorSlug: "gini", countryCode: "ZA", rank: 170, score: 63.0, year: 2022, confidence: "official", lastUpdated: "2023", notes: "World Bank" },
  { indicatorSlug: "gini", countryCode: "NO", rank: 5, score: 27.7, year: 2022, confidence: "official", lastUpdated: "2023", notes: "World Bank" },
  { indicatorSlug: "gini", countryCode: "US", rank: 50, score: 39.8, year: 2022, confidence: "official", lastUpdated: "2023", notes: "World Bank" },

  // Maternal Mortality
  { indicatorSlug: "maternal-mortality", countryCode: "IN", rank: 100, score: 103, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WHO, per 100k live births" },
  { indicatorSlug: "maternal-mortality", countryCode: "US", rank: 40, score: 22, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WHO" },
  { indicatorSlug: "maternal-mortality", countryCode: "NO", rank: 1, score: 2, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WHO" },

  // Physicians
  { indicatorSlug: "physicians", countryCode: "IN", rank: 120, score: 0.7, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, per 1000" },
  { indicatorSlug: "physicians", countryCode: "US", rank: 45, score: 2.6, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "physicians", countryCode: "NO", rank: 10, score: 4.8, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // Hospital Beds
  { indicatorSlug: "hospital-beds", countryCode: "IN", rank: 130, score: 0.5, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, per 1000" },
  { indicatorSlug: "hospital-beds", countryCode: "KR", rank: 1, score: 12.7, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "hospital-beds", countryCode: "JP", rank: 2, score: 12.6, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "hospital-beds", countryCode: "US", rank: 50, score: 2.8, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // CO2 per capita
  { indicatorSlug: "co2-per-capita", countryCode: "IN", rank: 135, score: 1.9, year: 2023, confidence: "official", lastUpdated: "2024", notes: "Our World in Data" },
  { indicatorSlug: "co2-per-capita", countryCode: "US", rank: 50, score: 14.9, year: 2023, confidence: "official", lastUpdated: "2024", notes: "Our World in Data" },
  { indicatorSlug: "co2-per-capita", countryCode: "CN", rank: 80, score: 8.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "Our World in Data" },

  // Forest Cover
  { indicatorSlug: "forest-cover", countryCode: "IN", rank: 95, score: 24.4, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, % of land area" },
  { indicatorSlug: "forest-cover", countryCode: "BR", rank: 40, score: 59.4, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "forest-cover", countryCode: "JP", rank: 55, score: 68.5, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // Renewable Share
  { indicatorSlug: "renewable-share", countryCode: "IN", rank: 50, score: 19.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "IRENA, % of total energy" },
  { indicatorSlug: "renewable-share", countryCode: "IS", rank: 1, score: 85.6, year: 2023, confidence: "official", lastUpdated: "2024", notes: "IRENA" },
  { indicatorSlug: "renewable-share", countryCode: "NO", rank: 5, score: 71.5, year: 2023, confidence: "official", lastUpdated: "2024", notes: "IRENA" },

  // Inflation
  { indicatorSlug: "inflation", countryCode: "IN", rank: 60, score: 4.9, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "inflation", countryCode: "US", rank: 80, score: 2.8, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },
  { indicatorSlug: "inflation", countryCode: "CN", rank: 30, score: 1.2, year: 2025, confidence: "official", lastUpdated: "Apr 2025", notes: "IMF WEO" },

  // GCI
  { indicatorSlug: "gci", countryCode: "IN", rank: 39, score: 63.4, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WEF GCI 2024" },
  { indicatorSlug: "gci", countryCode: "SG", rank: 1, score: 83.1, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WEF GCI 2024" },
  { indicatorSlug: "gci", countryCode: "CH", rank: 4, score: 80.3, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WEF GCI 2024" },

  // Social Progress
  { indicatorSlug: "social-progress", countryCode: "IN", rank: 110, score: 54.3, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Social Progress Index 2024" },
  { indicatorSlug: "social-progress", countryCode: "NO", rank: 1, score: 92.6, year: 2024, confidence: "official", lastUpdated: "2024", notes: "SPI 2024" },

  // MPI
  { indicatorSlug: "mpi", countryCode: "IN", rank: 80, score: 16.4, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNDP MPI, % in poverty" },
  { indicatorSlug: "mpi", countryCode: "BD", rank: 75, score: 18.7, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNDP MPI" },
  { indicatorSlug: "mpi", countryCode: "NP", rank: 65, score: 12.4, year: 2024, confidence: "official", lastUpdated: "2024", notes: "UNDP MPI" },

  // Rule of Law
  { indicatorSlug: "rule-of-law", countryCode: "IN", rank: 78, score: 0.49, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WJP Rule of Law Index 2024" },
  { indicatorSlug: "rule-of-law", countryCode: "NO", rank: 1, score: 0.91, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WJP 2024" },

  // Cybersecurity
  { indicatorSlug: "cybersecurity", countryCode: "IN", rank: 10, score: 76.5, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU Global Cybersecurity Index" },
  { indicatorSlug: "cybersecurity", countryCode: "US", rank: 1, score: 100, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU GCI" },
  { indicatorSlug: "cybersecurity", countryCode: "GB", rank: 2, score: 98.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ITU GCI" },

  // Road Safety
  { indicatorSlug: "road-safety", countryCode: "IN", rank: 160, score: 15.3, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WHO, deaths per 100k" },
  { indicatorSlug: "road-safety", countryCode: "NO", rank: 1, score: 2.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WHO" },
  { indicatorSlug: "road-safety", countryCode: "US", rank: 80, score: 12.9, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WHO" },

  // Female Labor Force
  { indicatorSlug: "flfp", countryCode: "IN", rank: 130, score: 24.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, % of women 15+" },
  { indicatorSlug: "flfp", countryCode: "CH", rank: 1, score: 82.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "flfp", countryCode: "US", rank: 20, score: 57.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "flfp", countryCode: "CN", rank: 10, score: 61.0, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // GovTech
  { indicatorSlug: "govtech", countryCode: "IN", rank: 14, score: 68.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "World Bank GovTech Maturity Index" },
  { indicatorSlug: "govtech", countryCode: "KR", rank: 1, score: 90.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WB GTMI" },
  { indicatorSlug: "govtech", countryCode: "US", rank: 8, score: 78.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "WB GTMI" },

  // Open Budget
  { indicatorSlug: "open-budget", countryCode: "IN", rank: 45, score: 52, year: 2024, confidence: "official", lastUpdated: "2024", notes: "IBP Open Budget Survey" },
  { indicatorSlug: "open-budget", countryCode: "GB", rank: 1, score: 80, year: 2024, confidence: "official", lastUpdated: "2024", notes: "IBP OBS" },
  { indicatorSlug: "open-budget", countryCode: "US", rank: 10, score: 73, year: 2024, confidence: "official", lastUpdated: "2024", notes: "IBP OBS" },

  // Political Stability
  { indicatorSlug: "political-stability", countryCode: "IN", rank: 95, score: -0.72, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WGI, percentile rank" },
  { indicatorSlug: "political-stability", countryCode: "NO", rank: 1, score: 1.28, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WGI" },

  // Govt Effectiveness
  { indicatorSlug: "govt-effectiveness", countryCode: "IN", rank: 85, score: -0.12, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WGI, percentile rank" },
  { indicatorSlug: "govt-effectiveness", countryCode: "SG", rank: 1, score: 2.35, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WGI" },

  // Crime Index
  { indicatorSlug: "crime-index", countryCode: "IN", rank: 60, score: 44.5, year: 2025, confidence: "estimated", lastUpdated: "2025", notes: "Numbeo Crime Index 2025" },
  { indicatorSlug: "crime-index", countryCode: "JP", rank: 1, score: 22.5, year: 2025, confidence: "estimated", lastUpdated: "2025", notes: "Numbeo" },

  // Terrorism Index
  { indicatorSlug: "terrorism-index", countryCode: "IN", rank: 8, score: 5.53, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Global Terrorism Index 2024" },
  { indicatorSlug: "terrorism-index", countryCode: "US", rank: 35, score: 1.87, year: 2024, confidence: "official", lastUpdated: "2024", notes: "GTI 2024" },

  // Air Quality
  { indicatorSlug: "air-quality", countryCode: "IN", rank: 1, score: 50.7, year: 2024, confidence: "official", lastUpdated: "2024", notes: "IQAir World Air Quality Report" },
  { indicatorSlug: "air-quality", countryCode: "CH", rank: 5, score: 10.2, year: 2024, confidence: "official", lastUpdated: "2024", notes: "IQAir" },
  { indicatorSlug: "air-quality", countryCode: "JP", rank: 20, score: 6.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "IQAir" },

  // CCPI
  { indicatorSlug: "ccpi", countryCode: "IN", rank: 10, score: 63.89, year: 2025, confidence: "official", lastUpdated: "Nov 2024", notes: "Germanwatch CCPI 2025" },
  { indicatorSlug: "ccpi", countryCode: "DK", rank: 1, score: 80.61, year: 2025, confidence: "official", lastUpdated: "Nov 2024", notes: "CCPI 2025" },

  // LPI
  { indicatorSlug: "lpi", countryCode: "IN", rank: 38, score: 3.55, year: 2023, confidence: "official", lastUpdated: "2023", notes: "World Bank LPI 2023" },
  { indicatorSlug: "lpi", countryCode: "SG", rank: 1, score: 4.30, year: 2023, confidence: "official", lastUpdated: "2023", notes: "WB LPI" },

  // Economic Freedom
  { indicatorSlug: "economic-freedom", countryCode: "IN", rank: 83, score: 54.2, year: 2025, confidence: "official", lastUpdated: "2025", notes: "Heritage Foundation Index of Economic Freedom 2025" },
  { indicatorSlug: "economic-freedom", countryCode: "SG", rank: 1, score: 83.5, year: 2025, confidence: "official", lastUpdated: "2025", notes: "Heritage 2025" },
  { indicatorSlug: "economic-freedom", countryCode: "US", rank: 12, score: 71.5, year: 2025, confidence: "official", lastUpdated: "2025", notes: "Heritage 2025" },

  // NRI
  { indicatorSlug: "nri", countryCode: "IN", rank: 35, score: 51.8, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Portulans NRI 2024" },
  { indicatorSlug: "nri", countryCode: "US", rank: 1, score: 81.3, year: 2024, confidence: "official", lastUpdated: "2024", notes: "NRI 2024" },

  // Patents
  { indicatorSlug: "patents", countryCode: "IN", rank: 40, score: 16, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WIPO, per million pop" },
  { indicatorSlug: "patents", countryCode: "KR", rank: 1, score: 816, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WIPO" },
  { indicatorSlug: "patents", countryCode: "JP", rank: 2, score: 500, year: 2023, confidence: "official", lastUpdated: "2024", notes: "WIPO" },

  // School Enrollment
  { indicatorSlug: "school-enrollment", countryCode: "IN", rank: 50, score: 68, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank, tertiary gross %" },
  { indicatorSlug: "school-enrollment", countryCode: "US", rank: 15, score: 88, year: 2023, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // Quality of Life
  { indicatorSlug: "quality-of-life", countryCode: "IN", rank: 50, score: 108.5, year: 2025, confidence: "estimated", lastUpdated: "2025", notes: "Numbeo Quality of Life Index 2025" },
  { indicatorSlug: "quality-of-life", countryCode: "CH", rank: 1, score: 208.5, year: 2025, confidence: "estimated", lastUpdated: "2025", notes: "Numbeo 2025" },

  // Urbanization
  { indicatorSlug: "urbanization", countryCode: "IN", rank: 95, score: 36.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "World Bank, % urban" },
  { indicatorSlug: "urbanization", countryCode: "US", rank: 10, score: 83.3, year: 2024, confidence: "official", lastUpdated: "2024", notes: "World Bank" },
  { indicatorSlug: "urbanization", countryCode: "CN", rank: 50, score: 65.0, year: 2024, confidence: "official", lastUpdated: "2024", notes: "World Bank" },

  // ODIN
  { indicatorSlug: "odin", countryCode: "IN", rank: 40, score: 65, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Open Data Watch ODIN 2024" },
  { indicatorSlug: "odin", countryCode: "US", rank: 5, score: 88, year: 2024, confidence: "official", lastUpdated: "2024", notes: "ODIN 2024" },

  // Global Skills
  { indicatorSlug: "global-skills", countryCode: "IN", rank: 15, score: 57.5, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Coursera Global Skills Index 2024" },
  { indicatorSlug: "global-skills", countryCode: "CH", rank: 1, score: 74.2, year: 2024, confidence: "official", lastUpdated: "2024", notes: "Coursera GSI" },

  // QS Rankings (best Indian university)
  { indicatorSlug: "qs-rankings", countryCode: "IN", rank: 14, score: 1, year: 2025, confidence: "official", lastUpdated: "2025", notes: "IIT Bombay rank in QS World 2025" },
  { indicatorSlug: "qs-rankings", countryCode: "GB", rank: 1, score: 1, year: 2025, confidence: "official", lastUpdated: "2025", notes: "MIT is #1 globally" },
];
