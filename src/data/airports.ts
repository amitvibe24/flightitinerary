// Flight Itinerary Generator - Airport Data

export interface Airport {
  value: string;
  label: string;
  fullName: string;
  tz: number;
}

export interface AirportGroup {
  [country: string]: Airport[];
}

export const airports: AirportGroup = {
  "India": [
    {"value":"IXA","label":"Agartala (IXA)","fullName":"Maharaja Bir Bikram Airport","tz":5.5},
    {"value":"AGX","label":"Agatti (AGX)","fullName":"Agatti Airport","tz":5.5},
    {"value":"AGR","label":"Agra (AGR)","fullName":"Agra Airport","tz":5.5},
    {"value":"AMD","label":"Ahmedabad (AMD)","fullName":"Sardar Vallabhbhai Patel Int'l Airport","tz":5.5},
    {"value":"AJL","label":"Aizawl (AJL)","fullName":"Lengpui Airport","tz":5.5},
    {"value":"AKD","label":"Akola (AKD)","fullName":"Akola Airport","tz":5.5},
    {"value":"IXD","label":"Allahabad (IXD)","fullName":"Allahabad Airport","tz":5.5},
    {"value":"IXV","label":"Along (IXV)","fullName":"Along Airport","tz":5.5},
    {"value":"ATQ","label":"Amritsar (ATQ)","fullName":"Sri Guru Ram Dass Jee Int'l Airport","tz":5.5},
    {"value":"IXU","label":"Aurangabad (IXU)","fullName":"Aurangabad Airport","tz":5.5},
    {"value":"IXB","label":"Bagdogra (IXB)","fullName":"Bagdogra Airport","tz":5.5},
    {"value":"BLR","label":"Bengaluru (BLR)","fullName":"Kempegowda Int'l Airport","tz":5.5},
    {"value":"BEK","label":"Bareilly (BEK)","fullName":"Bareilly Airport","tz":5.5},
    {"value":"IXG","label":"Belagavi (IXG)","fullName":"Belgaum Airport","tz":5.5},
    {"value":"BHO","label":"Bhopal (BHO)","fullName":"Raja Bhoj Airport","tz":5.5},
    {"value":"BBI","label":"Bhubaneswar (BBI)","fullName":"Biju Patnaik Int'l Airport","tz":5.5},
    {"value":"BHJ","label":"Bhuj (BHJ)","fullName":"Bhuj Airport","tz":5.5},
    {"value":"IXC","label":"Chandigarh (IXC)","fullName":"Chandigarh Int'l Airport","tz":5.5},
    {"value":"COK","label":"Kochi (COK)","fullName":"Cochin Int'l Airport","tz":5.5},
    {"value":"CCU","label":"Kolkata (CCU)","fullName":"Netaji Subhas Chandra Bose Int'l Airport","tz":5.5},
    {"value":"CJB","label":"Coimbatore (CJB)","fullName":"Coimbatore Int'l Airport","tz":5.5},
    {"value":"CBD","label":"Car Nicobar (CBD)","fullName":"Car Nicobar Air Force Base","tz":5.5},
    {"value":"DBR","label":"Darbhanga (DBR)","fullName":"Darbhanga Airport","tz":5.5},
    {"value":"DED","label":"Dehradun (DED)","fullName":"Jolly Grant Airport","tz":5.5},
    {"value":"DEL","label":"Delhi (DEL)","fullName":"Indira Gandhi Int'l Airport","tz":5.5},
    {"value":"DGH","label":"Deoghar (DGH)","fullName":"Deoghar Airport","tz":5.5},
    {"value":"DIB","label":"Dibrugarh (DIB)","fullName":"Dibrugarh Airport","tz":5.5},
    {"value":"DMU","label":"Dimapur (DMU)","fullName":"Dimapur Airport","tz":5.5},
    {"value":"DIU","label":"Diu (DIU)","fullName":"Diu Airport","tz":5.5},
    {"value":"GAU","label":"Guwahati (GAU)","fullName":"Lokpriya Gopinath Bordoloi Int'l Airport","tz":5.5},
    {"value":"GAY","label":"Gaya (GAY)","fullName":"Gaya Airport","tz":5.5},
    {"value":"GOP","label":"Gorakhpur (GOP)","fullName":"Gorakhpur Airport","tz":5.5},
    {"value":"GWL","label":"Gwalior (GWL)","fullName":"Gwalior Airport","tz":5.5},
    {"value":"HBX","label":"Hubli (HBX)","fullName":"Hubli Airport","tz":5.5},
    {"value":"HYD","label":"Hyderabad (HYD)","fullName":"Rajiv Gandhi Int'l Airport","tz":5.5},
    {"value":"IMF","label":"Imphal (IMF)","fullName":"Imphal Int'l Airport","tz":5.5},
    {"value":"IDR","label":"Indore (IDR)","fullName":"Devi Ahilya Bai Holkar Airport","tz":5.5},
    {"value":"JLR","label":"Jabalpur (JLR)","fullName":"Jabalpur Airport","tz":5.5},
    {"value":"JAI","label":"Jaipur (JAI)","fullName":"Jaipur Int'l Airport","tz":5.5},
    {"value":"JSA","label":"Jaisalmer (JSA)","fullName":"Jaisalmer Airport","tz":5.5},
    {"value":"IXJ","label":"Jammu (IXJ)","fullName":"Jammu Airport","tz":5.5},
    {"value":"IXW","label":"Jamshedpur (IXW)","fullName":"Sonari Airport","tz":5.5},
    {"value":"JDH","label":"Jodhpur (JDH)","fullName":"Jodhpur Airport","tz":5.5},
    {"value":"JRH","label":"Jorhat (JRH)","fullName":"Jorhat Airport","tz":5.5},
    {"value":"IXH","label":"Kailashahar (IXH)","fullName":"Kailashahar Airport","tz":5.5},
    {"value":"CNN","label":"Kannur (CNN)","fullName":"Kannur Int'l Airport","tz":5.5},
    {"value":"KNU","label":"Kanpur (KNU)","fullName":"Kanpur Airport","tz":5.5},
    {"value":"IXY","label":"Kandla (IXY)","fullName":"Kandla Airport","tz":5.5},
    {"value":"KLH","label":"Kolhapur (KLH)","fullName":"Kolhapur Airport","tz":5.5},
    {"value":"IXK","label":"Keshod (IXK)","fullName":"Keshod Airport","tz":5.5},
    {"value":"HJR","label":"Khajuraho (HJR)","fullName":"Khajuraho Airport","tz":5.5},
    {"value":"IXQ","label":"Kamalpur (IXQ)","fullName":"Kamalpur Airport","tz":5.5},
    {"value":"KUU","label":"Kullu (KUU)","fullName":"Kullu Manali Airport","tz":5.5},
    {"value":"IXL","label":"Leh (IXL)","fullName":"Kushok Bakula Rimpochee Airport","tz":5.5},
    {"value":"LKO","label":"Lucknow (LKO)","fullName":"Chaudhary Charan Singh Int'l Airport","tz":5.5},
    {"value":"LUH","label":"Ludhiana (LUH)","fullName":"Ludhiana Airport","tz":5.5},
    {"value":"IXM","label":"Madurai (IXM)","fullName":"Madurai Airport","tz":5.5},
    {"value":"IXE","label":"Mangalore (IXE)","fullName":"Mangalore Int'l Airport","tz":5.5},
    {"value":"BOM","label":"Mumbai (BOM)","fullName":"Chhatrapati Shivaji Maharaj Int'l Airport","tz":5.5},
    {"value":"MYQ","label":"Mysore (MYQ)","fullName":"Mysore Airport","tz":5.5},
    {"value":"NAG","label":"Nagpur (NAG)","fullName":"Dr. Babasaheb Ambedkar Int'l Airport","tz":5.5},
    {"value":"ISK","label":"Nashik (ISK)","fullName":"Nashik Airport","tz":5.5},
    {"value":"PAT","label":"Patna (PAT)","fullName":"Jay Prakash Narayan Airport","tz":5.5},
    {"value":"IXZ","label":"Port Blair (IXZ)","fullName":"Veer Savarkar Int'l Airport","tz":5.5},
    {"value":"PNQ","label":"Pune (PNQ)","fullName":"Pune Airport","tz":5.5},
    {"value":"PYB","label":"Jeypore (PYB)","fullName":"Jeypore Airport","tz":5.5},
    {"value":"RJA","label":"Rajahmundry (RJA)","fullName":"Rajahmundry Airport","tz":5.5},
    {"value":"RAJ","label":"Rajkot (RAJ)","fullName":"Rajkot Airport","tz":5.5},
    {"value":"RPR","label":"Raipur (RPR)","fullName":"Swami Vivekananda Airport","tz":5.5},
    {"value":"IXR","label":"Ranchi (IXR)","fullName":"Birsa Munda Airport","tz":5.5},
    {"value":"RRK","label":"Rourkela (RRK)","fullName":"Rourkela Airport","tz":5.5},
    {"value":"RTC","label":"Ratnagiri (RTC)","fullName":"Ratnagiri Airport","tz":5.5},
    {"value":"SHL","label":"Shillong (SHL)","fullName":"Shillong Airport","tz":5.5},
    {"value":"SXV","label":"Salem (SXV)","fullName":"Salem Airport","tz":5.5},
    {"value":"TNI","label":"Satna (TNI)","fullName":"Satna Airport","tz":5.5},
    {"value":"STV","label":"Surat (STV)","fullName":"Surat Int'l Airport","tz":5.5},
    {"value":"SXR","label":"Srinagar (SXR)","fullName":"Srinagar Int'l Airport","tz":5.5},
    {"value":"TEZ","label":"Tezpur (TEZ)","fullName":"Tezpur Airport","tz":5.5},
    {"value":"TRZ","label":"Tiruchirappalli (TRZ)","fullName":"Tiruchirappalli Int'l Airport","tz":5.5},
    {"value":"TIR","label":"Tirupati (TIR)","fullName":"Tirupati Airport","tz":5.5},
    {"value":"TRV","label":"Thiruvananthapuram (TRV)","fullName":"Trivandrum Int'l Airport","tz":5.5},
    {"value":"TCR","label":"Tuticorin (TCR)","fullName":"Tuticorin Airport","tz":5.5},
    {"value":"UDR","label":"Udaipur (UDR)","fullName":"Maharana Pratap Airport","tz":5.5},
    {"value":"VGA","label":"Vijayawada (VGA)","fullName":"Vijayawada Airport","tz":5.5},
    {"value":"VNS","label":"Varanasi (VNS)","fullName":"Lal Bahadur Shastri Airport","tz":5.5},
    {"value":"VTZ","label":"Visakhapatnam (VTZ)","fullName":"Visakhapatnam Airport","tz":5.5},
    {"value":"AYJ","label":"Ayodhya (AYJ)","fullName":"Maharishi Valmiki Int'l Airport Ayodhya Dham","tz":5.5}
  ],
  
  "UAE": [
    {"value":"AUH","label":"Abu Dhabi (AUH)","fullName":"Zayed Int'l Airport","tz":4},
    {"value":"DXB","label":"Dubai (DXB)","fullName":"Dubai Int'l Airport","tz":4},
    {"value":"DWC","label":"Dubai (DWC)","fullName":"Al Maktoum Int'l Airport","tz":4},
    {"value":"SHJ","label":"Sharjah (SHJ)","fullName":"Sharjah Int'l Airport","tz":4},
    {"value":"AAN","label":"Al Ain (AAN)","fullName":"Al Ain Int'l Airport","tz":4},
    {"value":"AZI","label":"Abu Dhabi (AZI)","fullName":"Al Bateen Executive Airport","tz":4},
    {"value":"FJR","label":"Fujairah (FJR)","fullName":"Fujairah Int'l Airport","tz":4},
    {"value":"RKT","label":"Ras Al Khaimah (RKT)","fullName":"Ras Al Khaimah Int'l Airport","tz":4}
  ],
  
  "Saudi Arabia": [
    {"value":"AHB","label":"Abha (AHB)","fullName":"Abha Int'l Airport","tz":3},
    {"value":"HOF","label":"Al-Hofuf (HOF)","fullName":"Al-Ahsa Int'l Airport","tz":3},
    {"value":"ULH","label":"AlUla (ULH)","fullName":"AlUla Int'l Airport","tz":3},
    {"value":"ELQ","label":"Buraidah (ELQ)","fullName":"Prince Naif bin Abdulaziz Int'l Airport","tz":3},
    {"value":"DMM","label":"Dammam (DMM)","fullName":"King Fahd Int'l Airport","tz":3},
    {"value":"DWD","label":"Dawadmi (DWD)","fullName":"Dawadmi Domestic Airport","tz":3},
    {"value":"GIZ","label":"Gizan (GIZ)","fullName":"King Abdullah bin Abdulaziz Airport","tz":3},
    {"value":"JED","label":"Jeddah (JED)","fullName":"King Abdulaziz Int'l Airport","tz":3},
    {"value":"HAS","label":"Ha'il (HAS)","fullName":"Ha'il Regional Airport","tz":3},
    {"value":"MED","label":"Medina (MED)","fullName":"Prince Mohammad bin Abdulaziz Int'l Airport","tz":3},
    {"value":"NUM","label":"Neom (NUM)","fullName":"Neom Bay Airport","tz":3},
    {"value":"RUH","label":"Riyadh (RUH)","fullName":"King Khalid Int'l Airport","tz":3},
    {"value":"TIF","label":"Taif (TIF)","fullName":"Taif Int'l Airport","tz":3},
    {"value":"TUU","label":"Tabuk (TUU)","fullName":"Tabuk Regional Airport","tz":3},
    {"value":"YNB","label":"Yanbu (YNB)","fullName":"Yanbu Airport","tz":3}
  ],
  
  "Oman & Qatar": [
    {"value":"MCT","label":"Muscat (MCT)","fullName":"Muscat Int'l Airport","tz":4},
    {"value":"DOH","label":"Doha (DOH)","fullName":"Hamad Int'l Airport","tz":3},
    {"value":"SLL","label":"Salalah (SLL)","fullName":"Salalah Airport","tz":4},
    {"value":"DQM","label":"Duqm (DQM)","fullName":"Duqm Int'l Airport","tz":4},
    {"value":"OHS","label":"Sohar (OHS)","fullName":"Sohar Int'l Airport","tz":4},
    {"value":"KHS","label":"Khasab (KHS)","fullName":"Khasab Airport","tz":4}
  ],
  
  "Kuwait & Bahrain": [
    {"value":"KWI","label":"Kuwait City (KWI)","fullName":"Kuwait Int'l Airport","tz":3},
    {"value":"BAH","label":"Manama (BAH)","fullName":"Bahrain Int'l Airport","tz":3}
  ],
  
  "Southeast Asia": [
    {"value":"SIN","label":"Singapore (SIN)","fullName":"Singapore Changi Airport","tz":8},
    {"value":"BKK","label":"Bangkok (BKK)","fullName":"Suvarnabhumi Airport","tz":7},
    {"value":"DMK","label":"Bangkok (DMK)","fullName":"Don Mueang Int'l Airport","tz":7},
    {"value":"KUL","label":"Kuala Lumpur (KUL)","fullName":"Kuala Lumpur Int'l Airport","tz":8},
    {"value":"CGK","label":"Jakarta (CGK)","fullName":"Soekarno-Hatta Int'l Airport","tz":7},
    {"value":"MNL","label":"Manila (MNL)","fullName":"Ninoy Aquino Int'l Airport","tz":8},
    {"value":"HAN","label":"Hanoi (HAN)","fullName":"Noi Bai Int'l Airport","tz":7},
    {"value":"SGN","label":"Ho Chi Minh City (SGN)","fullName":"Tan Son Nhat Int'l Airport","tz":7},
    {"value":"DPS","label":"Bali (DPS)","fullName":"Ngurah Rai Int'l Airport","tz":8},
    {"value":"PNH","label":"Phnom Penh (PNH)","fullName":"Phnom Penh Int'l Airport","tz":7},
    {"value":"RGN","label":"Yangon (RGN)","fullName":"Yangon Int'l Airport","tz":6.5}
  ],
  
  "East Asia": [
    {"value":"HKG","label":"Hong Kong (HKG)","fullName":"Hong Kong Int'l Airport","tz":8},
    {"value":"PEK","label":"Beijing (PEK)","fullName":"Beijing Capital Int'l Airport","tz":8},
    {"value":"PVG","label":"Shanghai (PVG)","fullName":"Shanghai Pudong Int'l Airport","tz":8},
    {"value":"CAN","label":"Guangzhou (CAN)","fullName":"Guangzhou Baiyun Int'l Airport","tz":8},
    {"value":"NRT","label":"Tokyo (NRT)","fullName":"Narita Int'l Airport","tz":9},
    {"value":"HND","label":"Tokyo (HND)","fullName":"Haneda Airport","tz":9},
    {"value":"ICN","label":"Seoul (ICN)","fullName":"Incheon Int'l Airport","tz":9},
    {"value":"TPE","label":"Taipei (TPE)","fullName":"Taiwan Taoyuan Int'l Airport","tz":8}
  ],
  
  "Europe": [
    {"value":"LHR","label":"London (LHR)","fullName":"Heathrow Airport","tz":0},
    {"value":"LGW","label":"London (LGW)","fullName":"Gatwick Airport","tz":0},
    {"value":"CDG","label":"Paris (CDG)","fullName":"Charles de Gaulle Airport","tz":1},
    {"value":"FRA","label":"Frankfurt (FRA)","fullName":"Frankfurt Airport","tz":1},
    {"value":"AMS","label":"Amsterdam (AMS)","fullName":"Amsterdam Schiphol Airport","tz":1},
    {"value":"MAD","label":"Madrid (MAD)","fullName":"Adolfo Suárez Madrid-Barajas Airport","tz":1},
    {"value":"BCN","label":"Barcelona (BCN)","fullName":"Barcelona-El Prat Airport","tz":1},
    {"value":"FCO","label":"Rome (FCO)","fullName":"Leonardo da Vinci-Fiumicino Airport","tz":1},
    {"value":"MUC","label":"Munich (MUC)","fullName":"Munich Airport","tz":1},
    {"value":"IST","label":"Istanbul (IST)","fullName":"Istanbul Airport","tz":3},
    {"value":"VIE","label":"Vienna (VIE)","fullName":"Vienna Int'l Airport","tz":1},
    {"value":"ZRH","label":"Zurich (ZRH)","fullName":"Zurich Airport","tz":1},
    {"value":"CPH","label":"Copenhagen (CPH)","fullName":"Copenhagen Airport","tz":1},
    {"value":"ARN","label":"Stockholm (ARN)","fullName":"Stockholm Arlanda Airport","tz":1},
    {"value":"OSL","label":"Oslo (OSL)","fullName":"Oslo Airport","tz":1},
    {"value":"HEL","label":"Helsinki (HEL)","fullName":"Helsinki-Vantaa Airport","tz":2},
    {"value":"SVO","label":"Moscow (SVO)","fullName":"Sheremetyevo Int'l Airport","tz":3}
  ],
  
  "North America": [
    {"value":"JFK","label":"New York (JFK)","fullName":"John F. Kennedy Int'l Airport","tz":-5},
    {"value":"EWR","label":"Newark (EWR)","fullName":"Newark Liberty Int'l Airport","tz":-5},
    {"value":"LAX","label":"Los Angeles (LAX)","fullName":"Los Angeles Int'l Airport","tz":-8},
    {"value":"SFO","label":"San Francisco (SFO)","fullName":"San Francisco Int'l Airport","tz":-8},
    {"value":"ORD","label":"Chicago (ORD)","fullName":"O'Hare Int'l Airport","tz":-6},
    {"value":"DFW","label":"Dallas (DFW)","fullName":"Dallas/Fort Worth Int'l Airport","tz":-6},
    {"value":"MIA","label":"Miami (MIA)","fullName":"Miami Int'l Airport","tz":-5},
    {"value":"SEA","label":"Seattle (SEA)","fullName":"Seattle-Tacoma Int'l Airport","tz":-8},
    {"value":"YYZ","label":"Toronto (YYZ)","fullName":"Toronto Pearson Int'l Airport","tz":-5},
    {"value":"YVR","label":"Vancouver (YVR)","fullName":"Vancouver Int'l Airport","tz":-8}
  ],
  
  "Australia & Pacific": [
    {"value":"SYD","label":"Sydney (SYD)","fullName":"Sydney Kingsford Smith Airport","tz":10},
    {"value":"MEL","label":"Melbourne (MEL)","fullName":"Melbourne Airport","tz":10},
    {"value":"BNE","label":"Brisbane (BNE)","fullName":"Brisbane Airport","tz":10},
    {"value":"PER","label":"Perth (PER)","fullName":"Perth Airport","tz":8},
    {"value":"AKL","label":"Auckland (AKL)","fullName":"Auckland Airport","tz":12}
  ],
  
  "Africa & Middle East": [
    {"value":"CAI","label":"Cairo (CAI)","fullName":"Cairo Int'l Airport","tz":2},
    {"value":"JNB","label":"Johannesburg (JNB)","fullName":"O.R. Tambo Int'l Airport","tz":2},
    {"value":"CPT","label":"Cape Town (CPT)","fullName":"Cape Town Int'l Airport","tz":2},
    {"value":"NBO","label":"Nairobi (NBO)","fullName":"Jomo Kenyatta Int'l Airport","tz":3},
    {"value":"ADD","label":"Addis Ababa (ADD)","fullName":"Addis Ababa Bole Int'l Airport","tz":3},
    {"value":"TLV","label":"Tel Aviv (TLV)","fullName":"Ben Gurion Airport","tz":2},
    {"value":"AMM","label":"Amman (AMM)","fullName":"Queen Alia Int'l Airport","tz":2},
    {"value":"BEY","label":"Beirut (BEY)","fullName":"Beirut-Rafic Hariri Int'l Airport","tz":2}
  ]
};

// Helper to get airport by code
export const getAirportByCode = (code: string): Airport | undefined => {
  for (const country of Object.values(airports)) {
    const airport = country.find(a => a.value === code);
    if (airport) return airport;
  }
  return undefined;
};

// Helper to get country by airport code
export const getCountryByAirportCode = (code: string): string | undefined => {
  for (const [country, airportList] of Object.entries(airports)) {
    if (airportList.find(a => a.value === code)) {
      return country;
    }
  }
  return undefined;
};

// Get city from label
export const getCityFromLabel = (label: string): string => {
  return label.split('(')[0].trim();
};
