export type CompanyCategory = "MNC" | "Mid-sized" | "Other Organisations";

export interface CompanyItem {
  id: string;
  name: string;
  category: CompanyCategory;
  industry: string;
  initials: string;
  accentColor: string;
  logo?: string;
}

export const COMPANIES: CompanyItem[] = [
  // MNCs
  {
    id: "tcs",
    name: "Tata Consultancy Services",
    category: "MNC",
    industry: "IT & Consulting",
    initials: "TCS",
    accentColor: "#141414",
    logo: "https://www.google.com/s2/favicons?domain=tcs.com&sz=128",
  },
  {
    id: "infosys",
    name: "Infosys",
    category: "MNC",
    industry: "Technology Services",
    initials: "INF",
    accentColor: "#007CC3",
    logo: "https://www.google.com/s2/favicons?domain=infosys.com&sz=128",
  },
  {
    id: "accenture",
    name: "Accenture",
    category: "MNC",
    industry: "Global Consulting",
    initials: "ACN",
    accentColor: "#A100FF",
    logo: "https://www.google.com/s2/favicons?domain=accenture.com&sz=128",
  },
  {
    id: "wipro",
    name: "Wipro",
    category: "MNC",
    industry: "Digital & IT",
    initials: "WIP",
    accentColor: "#141414",
    logo: "https://www.google.com/s2/favicons?domain=wipro.com&sz=128",
  },
  {
    id: "cognizant",
    name: "Cognizant",
    category: "MNC",
    industry: "IT & Engineering",
    initials: "CTS",
    accentColor: "#0033A0",
    logo: "https://www.google.com/s2/favicons?domain=cognizant.com&sz=128",
  },
  {
    id: "capgemini",
    name: "Capgemini",
    category: "MNC",
    industry: "Consulting & Tech",
    initials: "CAP",
    accentColor: "#0070AD",
    logo: "https://www.google.com/s2/favicons?domain=capgemini.com&sz=128",
  },

  // Mid-sized Companies
  {
    id: "zoho",
    name: "Zoho Corporation",
    category: "Mid-sized",
    industry: "SaaS & Cloud",
    initials: "ZOH",
    accentColor: "#D91414",
    logo: "https://www.google.com/s2/favicons?domain=zoho.com&sz=128",
  },
  {
    id: "freshworks",
    name: "Freshworks",
    category: "Mid-sized",
    industry: "Enterprise Software",
    initials: "FRW",
    accentColor: "#141414",
    logo: "https://www.google.com/s2/favicons?domain=freshworks.com&sz=128",
  },
  {
    id: "persistent",
    name: "Persistent Systems",
    category: "Mid-sized",
    industry: "Digital Engineering",
    initials: "PER",
    accentColor: "#D91414",
    logo: "https://www.google.com/s2/favicons?domain=persistent.com&sz=128",
  },
  {
    id: "happiest-minds",
    name: "Happiest Minds",
    category: "Mid-sized",
    industry: "IT & Analytics",
    initials: "HMT",
    accentColor: "#141414",
    logo: "https://www.google.com/s2/favicons?domain=happiestminds.com&sz=128",
  },
  {
    id: "birlasoft",
    name: "Birlasoft",
    category: "Mid-sized",
    industry: "Enterprise IT",
    initials: "BSL",
    accentColor: "#D91414",
    logo: "https://www.google.com/s2/favicons?domain=birlasoft.com&sz=128",
  },

  // Other Organisations / Startups
  {
    id: "razorpay",
    name: "Razorpay",
    category: "Other Organisations",
    industry: "FinTech",
    initials: "RZP",
    accentColor: "#0C2451",
    logo: "https://www.google.com/s2/favicons?domain=razorpay.com&sz=128",
  },
  {
    id: "groww",
    name: "Groww",
    category: "Other Organisations",
    industry: "WealthTech",
    initials: "GRW",
    accentColor: "#141414",
    logo: "https://www.google.com/s2/favicons?domain=groww.in&sz=128",
  },
  {
    id: "meesho",
    name: "Meesho",
    category: "Other Organisations",
    industry: "E-Commerce",
    initials: "MSH",
    accentColor: "#D91414",
    logo: "https://www.google.com/s2/favicons?domain=meesho.com&sz=128",
  },
  {
    id: "urban-company",
    name: "Urban Company",
    category: "Other Organisations",
    industry: "Consumer Services",
    initials: "UC",
    accentColor: "#141414",
    logo: "https://www.google.com/s2/favicons?domain=urbancompany.com&sz=128",
  },
];
