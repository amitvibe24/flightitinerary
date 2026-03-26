import { ItineraryData, FlightLeg, Passenger } from "@/types/itinerary";
import { formatDate, formatTime, calculateDuration, formatINR } from "@/lib/itinerary-utils";
import { getAirportByCode, getCityFromLabel, getCountryByAirportCode } from "@/data/airports";

interface ItineraryPreviewProps {
  data: ItineraryData;
  onEdit: () => void;
  onPrint: () => void;
}

function FlightSegmentView({ leg }: { leg: FlightLeg }) {
  const fromAirport = getAirportByCode(leg.fromAirport);
  const toAirport = getAirportByCode(leg.toAirport);
  const duration = calculateDuration(
    leg.departureDateTime,
    leg.arrivalDateTime,
    leg.fromTz,
    leg.toTz
  );

  return (
    <div className="mt-3">
      <div className="mt-2">
        <p className="font-bold text-lg text-blue-700">{leg.airline}</p>
        <p className="text-gray-500 font-medium text-base">{leg.flightNumber}</p>
      </div>

      <div className="grid grid-cols-[1fr_1.2fr_1fr] items-start mt-2 gap-2">
        <div className="text-left">
          <p className="text-xl font-bold text-blue-600 airport-code">{leg.fromAirport}</p>
          <p className="text-2xl font-bold flight-time">{formatTime(leg.departureDateTime)}</p>
          <p className="font-semibold text-sm">{formatDate(leg.departureDateTime)}</p>
          <p className="text-xs text-gray-600">{fromAirport?.fullName}</p>
          {leg.fromTerminal !== "Not Applicable" && (
            <p className="text-xs text-gray-500">Terminal {leg.fromTerminal}</p>
          )}
        </div>

        <div className="text-center px-2 pt-1">
          <p className="text-xs text-gray-500">{duration}</p>
          <div className="flex items-center w-full my-2">
            <div className="w-2 h-2 bg-white border-2 border-blue-500 rounded-full"></div>
            <div className="flex-grow h-px bg-gray-300 border-t border-dashed"></div>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 text-blue-500"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M10.894 2.553a1 1 0 00-1.789 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
            </svg>
            <div className="flex-grow h-px bg-gray-300 border-t border-dashed"></div>
            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
          </div>
          <p className="text-xs font-medium text-gray-700 bg-gray-100 rounded-full py-0.5">
            {leg.fareType}
          </p>
        </div>

        <div className="text-right">
          <p className="text-xl font-bold text-blue-600 airport-code">{leg.toAirport}</p>
          <p className="text-2xl font-bold flight-time">{formatTime(leg.arrivalDateTime)}</p>
          <p className="font-semibold text-sm">{formatDate(leg.arrivalDateTime)}</p>
          <p className="text-xs text-gray-600">{toAirport?.fullName}</p>
          {leg.toTerminal !== "Not Applicable" && (
            <p className="text-xs text-gray-500">Terminal {leg.toTerminal}</p>
          )}
        </div>
      </div>
    </div>
  );
}

function PassengersView({ passengers, pnr }: { passengers: Passenger[]; pnr: string }) {
  return (
    <div className="mt-6 pt-4 border-t-2 border-dashed passenger-section">
      <h4 className="text-xs font-semibold text-gray-500 tracking-widest mb-2">
        TRAVELLER(S)
      </h4>
      <div className="space-y-2">
        {passengers.map((p, index) => (
          <div
            key={index}
            className="flex flex-col sm:flex-row sm:items-center bg-gray-50 rounded-lg px-3 py-1.5"
          >
            <div className="flex-1 mb-1 sm:mb-0">
              <p className="text-xs font-semibold text-gray-500 tracking-widest">
                PASSENGER {index + 1}
              </p>
              <p className="text-sm font-bold text-gray-900 passenger-name">
                {(p.title + " " + p.name).toUpperCase()}
              </p>
            </div>

            <div className="flex items-center justify-end gap-3 sm:ml-4">
              <svg
                className="h-8 w-24 sm:w-28 shrink-0"
                viewBox="0 0 120 30"
                preserveAspectRatio="none"
                fill="currentColor"
              >
                <path d="M0 0 h2 v30 h-2z M4 0 h1 v30 h-1z M7 0 h2 v30 h-2z M11 0 h1 v30 h-1z M14 0 h4 v30 h-4z M20 0 h1 v30 h-1z M23 0 h2 v30 h-2z M27 0 h1 v30 h-1z M30 0 h2 v30 h-2z M34 0 h1 v30 h-1z M37 0 h2 v30 h-2z M41 0 h4 v30 h-4z M47 0 h1 v30 h-1z M50 0 h2 v30 h-2z M54 0 h1 v30 h-1z M57 0 h2 v30 h-2z M61 0 h1 v30 h-1z M64 0 h4 v30 h-4z M70 0 h1 v30 h-1z M73 0 h2 v30 h-2z M77 0 h1 v30 h-1z M80 0 h2 v30 h-2z M84 0 h1 v30 h-1z M87 0 h4 v30 h-4z M93 0 h1 v30 h-1z M96 0 h2 v30 h-2z M100 0 h1 v30 h-1z M103 0 h2 v30 h-2z M107 0 h1 v30 h-1z M110 0 h4 v30 h-4z M116 0 h2 v30 h-2z M119 0 h1 v30 h-1z" />
              </svg>
              <div className="text-right shrink-0">
                <h4 className="text-xs font-semibold text-gray-500 tracking-widest">
                  AIRLINE PNR
                </h4>
                <p className="text-base font-bold text-blue-700">{pnr}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FareDisplay({ totalFare }: { totalFare: number }) {
  return (
    <div className="mt-4 pt-3 border-t-2 border-dashed fare-section">
      <div className="flex items-center justify-between bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg px-3 py-2">
        <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">
          Total Fare
        </span>
        <span className="text-lg font-bold text-blue-700">
          {formatINR(totalFare)}
        </span>
      </div>
    </div>
  );
}

function ImportantInfo({ isInternational }: { isInternational: boolean }) {
  const arrivalNote = isInternational
    ? "Please reach the airport at least 3 hours before departure. Check-in counters for international flights may close 90 minutes before departure."
    : "Please reach the airport at least 2 hours before departure. Check-in counters for domestic flights may close 60 minutes before departure.";

  return (
    <div className="mt-6 pt-3 border-t important-info">
      <h5 className="font-bold text-gray-700 text-sm">IMPORTANT INFORMATION</h5>
      <ul className="list-disc list-inside text-xs text-gray-600 mt-1.5 space-y-1 leading-tight">
        <li>
          This itinerary is not a boarding pass. Please complete web check-in or
          check-in at the airport to get your boarding pass.
        </li>
        <li>{arrivalNote}</li>
        <li>
          Carry a valid, government-issued photo ID for check-in. For
          international travel, ensure your passport has at least 6 months of
          validity and you have the required visas.
        </li>
        <li>
          Baggage allowances are subject to airline policies. Please verify with
          the airline for excess baggage charges.
        </li>
        <li>
          Restrictions apply on carrying liquids, aerosols, and gels in cabin
          baggage. Please check with the airline for details.
        </li>
        <li>
          All flight times are based on local airport times. Please check the
          flight status before leaving for the airport.
        </li>
        <li>
          For cancellations or amendments, airline fees will apply. Contact us for
          assistance.
        </li>
      </ul>
    </div>
  );
}

function QRCode() {
  return (
    <svg
      className="h-16 w-16"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 25 25"
      fill="none"
      stroke="#000"
      strokeWidth="1"
    >
      <path d="M1,1 H24 V24 H1Z M2,2 V23 H23 V2Z M4,4 H6 V6 H4Z M7,4 H9 V6 H7Z M10,4 H12 V6 H10Z M13,4 H15 V6 H13Z M16,4 H18 V6 H16Z M19,4 H21 V6 H19Z M4,7 H6 V9 H4Z M4,10 H6 V12 H4Z M4,13 H6 V15 H4Z M4,16 H6 V18 H4Z M4,19 H6 V21 H4Z M7,7 H9 V9 H7Z M7,10 H9 V12 H7Z M7,13 H9 V15 H7Z M7,16 H9 V18 H7Z M7,19 H9 V21 H7Z M10,7 H12 V9 H10Z M10,10 H12 V12 H10Z M10,13 H12 V15 H10Z M10,16 H12 V18 H10Z M10,19 H12 V21 H10Z M13,7 H15 V9 H13Z M13,10 H15 V12 H13Z M13,13 H15 V15 H13Z M13,16 H15 V18 H13Z M13,19 H15 V21 H13Z M16,7 H18 V9 H16Z M16,10 H18 V12 H16Z M16,13 H18 V15 H16Z M16,16 H18 V18 H16Z M16,19 H18 V21 H16Z M19,7 H21 V9 H19Z M19,10 H21 V12 H19Z M19,13 H21 V15 H19Z M19,16 H21 V18 H19Z M19,19 H21 V21 H19Z M5,5 H8 V8 H5Z M17,5 H20 V8 H17Z M5,17 H8 V20 H5Z M17,17 h3 v3 h-3z" />
    </svg>
  );
}

function TicketPage({
  title,
  fromCity,
  toCity,
  departureDate,
  leg1,
  leg2,
  layoverDuration,
  layoverCity,
  passengers,
  pnr,
  cabinBaggage,
  checkinBaggage,
  isInternational,
  showFare,
  totalFare,
}: {
  title: string;
  fromCity: string;
  toCity: string;
  departureDate: Date;
  leg1: FlightLeg;
  leg2?: FlightLeg;
  layoverDuration?: string;
  layoverCity?: string;
  passengers: Passenger[];
  pnr: string;
  cabinBaggage: string;
  checkinBaggage: string;
  isInternational: boolean;
  showFare: boolean;
  totalFare?: number;
}) {
  return (
    <div className="content-wrapper">
      <div className="main-content">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 ticket-header tracking-wide" style={{ fontFamily: 'Georgia, serif' }}>
            {title}
          </h1>
          <div className="w-full h-px bg-gray-300 mt-1"></div>
        </div>

        <div className="mt-2">
          <div className="flex justify-between items-baseline flex-wrap gap-2">
            <h3 className="text-lg font-semibold text-gray-700">
              {fromCity} to {toCity}
            </h3>
            <p className="text-base text-gray-600">{formatDate(departureDate)}</p>
          </div>
          <div className="w-full h-px bg-gray-300 mt-1"></div>
        </div>

        <div className="mt-4">
          <FlightSegmentView leg={leg1} />
        </div>

        <div className="mt-3 text-xs text-gray-700 bg-gray-100 p-2 rounded-md">
          Baggage (per Adult/Child) - Check-in:{" "}
          <span className="font-semibold">{checkinBaggage}</span>, Cabin:{" "}
          <span className="font-semibold">{cabinBaggage}</span>
        </div>

        {leg2 && layoverDuration && layoverCity && (
          <>
            <div className="my-4 text-center layover-info">
              <div className="inline-block mx-auto p-1.5 bg-blue-100 text-blue-800 text-xs font-semibold rounded-lg">
                Layover: {layoverDuration} in {layoverCity}
              </div>
            </div>
            <div className="mt-3">
              <FlightSegmentView leg={leg2} />
            </div>
          </>
        )}

        <PassengersView passengers={passengers} pnr={pnr} />

        {showFare && totalFare && totalFare > 0 && (
          <FareDisplay totalFare={totalFare} />
        )}

        <ImportantInfo isInternational={isInternational} />
      </div>

      <div className="mt-auto">
        <div className="mt-6 pt-4 border-t-2 border-dashed grid grid-cols-2 gap-6 items-center">
          <div>
            <p className="text-xs font-semibold text-blue-800">
              Thank you for choosing us. Have a safe journey!
            </p>
          </div>
          <div className="flex justify-end">
            <QRCode />
          </div>
        </div>
      </div>
    </div>
  );
}

export function ItineraryPreview({ data, onEdit, onPrint }: ItineraryPreviewProps) {
  const outboundLeg1 = data.outbound.leg1;
  const outboundLeg2 = data.outbound.leg2;
  
  const fromAirport = getAirportByCode(outboundLeg1.fromAirport);
  const finalOutboundAirport = outboundLeg2 
    ? getAirportByCode(outboundLeg2.toAirport)
    : getAirportByCode(outboundLeg1.toAirport);
  
  const fromCity = fromAirport ? getCityFromLabel(fromAirport.label) : '';
  const toCity = finalOutboundAirport ? getCityFromLabel(finalOutboundAirport.label) : '';
  
  const fromCountry = getCountryByAirportCode(outboundLeg1.fromAirport);
  const toCountry = getCountryByAirportCode(
    outboundLeg2 ? outboundLeg2.toAirport : outboundLeg1.toAirport
  );
  const isInternational = fromCountry !== toCountry;

  // Calculate layover for outbound
  let outboundLayoverDuration = '';
  let outboundLayoverCity = '';
  if (outboundLeg2) {
    outboundLayoverDuration = calculateDuration(
      outboundLeg1.arrivalDateTime,
      outboundLeg2.departureDateTime,
      outboundLeg1.toTz,
      outboundLeg2.fromTz
    );
    const layoverAirport = getAirportByCode(outboundLeg1.toAirport);
    outboundLayoverCity = layoverAirport ? getCityFromLabel(layoverAirport.label) : '';
  }

  // Return flight calculations
  let returnFromCity = '';
  let returnToCity = '';
  let returnLayoverDuration = '';
  let returnLayoverCity = '';
  let returnIsInternational = false;

  if (data.return) {
    const returnLeg1 = data.return.leg1;
    const returnLeg2 = data.return.leg2;
    
    const returnFromAirport = getAirportByCode(returnLeg1.fromAirport);
    const finalReturnAirport = returnLeg2
      ? getAirportByCode(returnLeg2.toAirport)
      : getAirportByCode(returnLeg1.toAirport);
    
    returnFromCity = returnFromAirport ? getCityFromLabel(returnFromAirport.label) : '';
    returnToCity = finalReturnAirport ? getCityFromLabel(finalReturnAirport.label) : '';
    
    const returnFromCountry = getCountryByAirportCode(returnLeg1.fromAirport);
    const returnToCountry = getCountryByAirportCode(
      returnLeg2 ? returnLeg2.toAirport : returnLeg1.toAirport
    );
    returnIsInternational = returnFromCountry !== returnToCountry;

    if (returnLeg2) {
      returnLayoverDuration = calculateDuration(
        returnLeg1.arrivalDateTime,
        returnLeg2.departureDateTime,
        returnLeg1.toTz,
        returnLeg2.fromTz
      );
      const layoverAirport = getAirportByCode(returnLeg1.toAirport);
      returnLayoverCity = layoverAirport ? getCityFromLabel(layoverAirport.label) : '';
    }
  }

  return (
    <div className="w-full max-w-full overflow-x-hidden">
      {/* Action Buttons */}
      <div className="no-print flex justify-center gap-4 mb-6 px-4">
        <button
          onClick={onEdit}
          className="px-6 py-3 bg-white text-primary border-2 border-primary rounded-lg font-semibold hover:bg-primary/5 transition-colors"
        >
          ✏️ Edit Itinerary
        </button>
        <button
          onClick={onPrint}
          className="px-6 py-3 bg-gradient-to-r from-[hsl(246,80%,60%)] to-[hsl(280,70%,55%)] text-white rounded-lg font-semibold hover:opacity-90 transition-opacity"
        >
          🖨️ Print / Save PDF
        </button>
      </div>

      {/* Outbound Ticket */}
      <div id="a4-page" style={{ border: 'none', outline: 'none', boxShadow: 'none' }}>
        <TicketPage
          title="FLIGHT TICKET"
          fromCity={fromCity}
          toCity={toCity}
          departureDate={outboundLeg1.departureDateTime}
          leg1={outboundLeg1}
          leg2={outboundLeg2}
          layoverDuration={outboundLayoverDuration}
          layoverCity={outboundLayoverCity}
          passengers={data.passengers}
          pnr={data.pnr}
          cabinBaggage={data.cabinBaggage}
          checkinBaggage={data.checkinBaggage}
          isInternational={isInternational}
          showFare={data.showFare}
          totalFare={data.totalFare}
        />
      </div>

      {/* Return Ticket */}
      {data.return && (
        <div id="a4-page" className="page-break" style={{ border: 'none', outline: 'none', boxShadow: 'none' }}>
          <TicketPage
            title="RETURN FLIGHT TICKET"
            fromCity={returnFromCity}
            toCity={returnToCity}
            departureDate={data.return.leg1.departureDateTime}
            leg1={data.return.leg1}
            leg2={data.return.leg2}
            layoverDuration={returnLayoverDuration}
            layoverCity={returnLayoverCity}
            passengers={data.passengers}
            pnr={data.returnPnr || data.pnr}
            cabinBaggage={data.cabinBaggage}
            checkinBaggage={data.checkinBaggage}
            isInternational={returnIsInternational}
            showFare={data.showFare}
            totalFare={data.totalFare}
          />
        </div>
      )}
    </div>
  );
}
