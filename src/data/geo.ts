export const indiaStatesAndCities: Record<string, string[]> = {
  "Andhra Pradesh": ["Vijayawada", "Visakhapatnam", "Guntur", "Nellore"],
  Delhi: ["New Delhi", "Dwarka", "Rohini", "Saket"],
  Gujarat: ["Ahmedabad", "Vadodara", "Surat", "Rajkot"],
  Haryana: ["Gurugram", "Faridabad", "Panipat", "Ambala"],
  Karnataka: ["Bengaluru", "Mysuru", "Mangaluru", "Hubli"],
  Maharashtra: ["Mumbai", "Pune", "Nagpur", "Nashik"],
  Punjab: ["Ludhiana", "Amritsar", "Jalandhar", "Patiala"],
  Rajasthan: ["Jaipur", "Udaipur", "Jodhpur", "Kota"],
  "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Trichy"],
  Telangana: ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
  "Uttar Pradesh": ["Lucknow", "Noida", "Ghaziabad", "Kanpur"],
  "West Bengal": ["Kolkata", "Howrah", "Durgapur", "Siliguri"],
};

export const boardOptions = [
  "CBSE",
  "ICSE",
  "State Board",
  "IB",
  "Cambridge",
] as const;

export const segmentOptions = ["K-5", "6-8", "9-12", "K-12"] as const;

export const priorityOptions = ["high", "medium", "low"] as const;
