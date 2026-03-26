// Flight Itinerary Generator - Airline Data

export interface AirlineCodes {
  [airline: string]: string;
}

export const airlineCodes: AirlineCodes = {
  // Indian Airlines
  "IndiGo": "6E",
  "Air India": "AI",
  "Air India Express": "IX",
  "Vistara": "UK",
  "SpiceJet": "SG",
  "Akasa Air": "QP",
  "Go First": "G8",
  "Alliance Air": "9I",
  "Star Air": "S5",
  "TruJet": "2T",
  
  // Middle East Airlines
  "Saudia": "SV",
  "Flynas": "XY",
  "Emirates": "EK",
  "Etihad Airways": "EY",
  "flydubai": "FZ",
  "Air Arabia": "G9",
  "Qatar Airways": "QR",
  "Oman Air": "WY",
  "SalamAir": "OV",
  "Gulf Air": "GF",
  "Kuwait Airways": "KU",
  "Jazeera Airways": "J9",
  "Royal Jordanian": "RJ",
  
  // Asian Airlines
  "Singapore Airlines": "SQ",
  "Thai Airways": "TG",
  "Malaysia Airlines": "MH",
  "AirAsia": "AK",
  "Cathay Pacific": "CX",
  "Japan Airlines": "JL",
  "All Nippon Airways": "NH",
  "Korean Air": "KE",
  "Asiana Airlines": "OZ",
  "China Eastern": "MU",
  "China Southern": "CZ",
  "Air China": "CA",
  "Vietnam Airlines": "VN",
  "Philippine Airlines": "PR",
  "Garuda Indonesia": "GA",
  
  // European Airlines
  "British Airways": "BA",
  "Lufthansa": "LH",
  "Air France": "AF",
  "KLM": "KL",
  "Swiss International": "LX",
  "Turkish Airlines": "TK",
  "Alitalia": "AZ",
  "Iberia": "IB",
  "Austrian Airlines": "OS",
  "Brussels Airlines": "SN",
  "Finnair": "AY",
  "SAS": "SK",
  "Aeroflot": "SU",
  
  // American Airlines
  "American Airlines": "AA",
  "Delta Air Lines": "DL",
  "United Airlines": "UA",
  "Southwest Airlines": "WN",
  "JetBlue Airways": "B6",
  "Alaska Airlines": "AS",
  "Air Canada": "AC",
  
  // Australian & Pacific
  "Qantas": "QF",
  "Virgin Australia": "VA",
  "Air New Zealand": "NZ",
  
  // African Airlines
  "Ethiopian Airlines": "ET",
  "Kenya Airways": "KQ",
  "South African Airways": "SA",
  "EgyptAir": "MS"
};

export const passengerTitles = ["Mr.", "Ms.", "Mrs.", "Miss."];

export const terminals = ["Not Applicable", "T1", "T2", "T3", "T4", "T5", "T6"];

// Get airline code by name
export const getAirlineCode = (airlineName: string): string => {
  return airlineCodes[airlineName] || "--";
};

// Get all airline names
export const getAirlineNames = (): string[] => {
  return Object.keys(airlineCodes);
};
