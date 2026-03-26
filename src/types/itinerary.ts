// Flight Itinerary Types

export interface Passenger {
  title: string;
  name: string;
}

export interface FlightLeg {
  airline: string;
  flightNumber: string;
  fareType: string;
  fromAirport: string;
  toAirport: string;
  fromTerminal: string;
  toTerminal: string;
  departureDateTime: Date;
  arrivalDateTime: Date;
  fromTz: number;
  toTz: number;
}

export interface FlightSegment {
  leg1: FlightLeg;
  leg2?: FlightLeg;
  flightType: 'non-stop' | '1-stop';
}

export interface ItineraryData {
  passengers: Passenger[];
  tripType: 'one-way' | 'round-trip';
  outbound: FlightSegment;
  return?: FlightSegment;
  cabinBaggage: string;
  checkinBaggage: string;
  pnr: string;
  returnPnr?: string;
  showFare: boolean;
  totalFare?: number;
}

export interface FormData {
  passengerCount: number;
  passengers: Passenger[];
  tripType: 'one-way' | 'round-trip';
  
  // Outbound Flight 1
  outboundFlightType: 'non-stop' | '1-stop';
  outbound1FromAirport: string;
  outbound1ToAirport: string;
  outbound1FromTerminal: string;
  outbound1ToTerminal: string;
  outbound1Airline: string;
  outbound1FlightNumber: string;
  outbound1DepartureDateTime: Date | null;
  outbound1ArrivalDateTime: Date | null;
  
  // Outbound Flight 2 (if 1-stop)
  outbound2FromAirport: string;
  outbound2ToAirport: string;
  outbound2FromTerminal: string;
  outbound2ToTerminal: string;
  outbound2Airline: string;
  outbound2FlightNumber: string;
  outbound2DepartureDateTime: Date | null;
  outbound2ArrivalDateTime: Date | null;
  
  // Return Flight 1
  returnFlightType: 'non-stop' | '1-stop';
  return1FromAirport: string;
  return1ToAirport: string;
  return1FromTerminal: string;
  return1ToTerminal: string;
  return1Airline: string;
  return1FlightNumber: string;
  return1DepartureDateTime: Date | null;
  return1ArrivalDateTime: Date | null;
  
  // Return Flight 2 (if 1-stop)
  return2FromAirport: string;
  return2ToAirport: string;
  return2FromTerminal: string;
  return2ToTerminal: string;
  return2Airline: string;
  return2FlightNumber: string;
  return2DepartureDateTime: Date | null;
  return2ArrivalDateTime: Date | null;
  
  // Baggage
  cabinBaggage: string;
  checkinBaggage: string;
  
  // Fare (optional)
  showFare: boolean;
  totalFare: string;

  // Custom PNR
  useCustomPNR: boolean;
  customPNR: string;
}

export const initialFormData: FormData = {
  passengerCount: 1,
  passengers: [{ title: '', name: '' }],
  tripType: 'one-way',
  
  outboundFlightType: 'non-stop',
  outbound1FromAirport: '',
  outbound1ToAirport: '',
  outbound1FromTerminal: '',
  outbound1ToTerminal: '',
  outbound1Airline: '',
  outbound1FlightNumber: '',
  outbound1DepartureDateTime: null,
  outbound1ArrivalDateTime: null,
  
  outbound2FromAirport: '',
  outbound2ToAirport: '',
  outbound2FromTerminal: '',
  outbound2ToTerminal: '',
  outbound2Airline: '',
  outbound2FlightNumber: '',
  outbound2DepartureDateTime: null,
  outbound2ArrivalDateTime: null,
  
  returnFlightType: 'non-stop',
  return1FromAirport: '',
  return1ToAirport: '',
  return1FromTerminal: '',
  return1ToTerminal: '',
  return1Airline: '',
  return1FlightNumber: '',
  return1DepartureDateTime: null,
  return1ArrivalDateTime: null,
  
  return2FromAirport: '',
  return2ToAirport: '',
  return2FromTerminal: '',
  return2ToTerminal: '',
  return2Airline: '',
  return2FlightNumber: '',
  return2DepartureDateTime: null,
  return2ArrivalDateTime: null,
  
  cabinBaggage: '7kg',
  checkinBaggage: '20kg',
  
  showFare: false,
  totalFare: '',
  useCustomPNR: false,
  customPNR: '',
};
