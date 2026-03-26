import { useState } from "react";
import { Plane, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import {
  PassengerSection,
  FlightSection,
  BaggageSection,
  FareSection,
  ItineraryPreview,
} from "@/components/itinerary";
import { FormData, initialFormData, ItineraryData, FlightLeg } from "@/types/itinerary";
import { generateRandomPNR } from "@/lib/itinerary-utils";
import { getAirportByCode, getCityFromLabel } from "@/data/airports";
import { getAirlineCode } from "@/data/airlines";
import { cn } from "@/lib/utils";

const Index = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState<FormData>(initialFormData);
  const [showPreview, setShowPreview] = useState(false);
  const [itineraryData, setItineraryData] = useState<ItineraryData | null>(null);

  const updateFormData = (updates: Partial<FormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const handleSwapAirports = () => {
    const temp = formData.outbound1FromAirport;
    updateFormData({
      outbound1FromAirport: formData.outbound1ToAirport,
      outbound1ToAirport: temp,
    });
  };

  const validateForm = (): boolean => {
    // Validate passengers
    for (let i = 0; i < formData.passengers.length; i++) {
      if (!formData.passengers[i].title) {
        toast({
          title: "Validation Error",
          description: `Please select a title for passenger ${i + 1}`,
          variant: "destructive",
        });
        return false;
      }
      if (!formData.passengers[i].name.trim()) {
        toast({
          title: "Validation Error",
          description: `Please enter name for passenger ${i + 1}`,
          variant: "destructive",
        });
        return false;
      }
    }

    // Validate outbound flight 1
    if (!formData.outbound1FromAirport) {
      toast({ title: "Validation Error", description: "Please select a departure airport", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1ToAirport) {
      toast({ title: "Validation Error", description: "Please select an arrival airport", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1FromTerminal) {
      toast({ title: "Validation Error", description: "Please select a departure terminal", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1ToTerminal) {
      toast({ title: "Validation Error", description: "Please select an arrival terminal", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1Airline) {
      toast({ title: "Validation Error", description: "Please select an airline", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1FlightNumber) {
      toast({ title: "Validation Error", description: "Please enter flight number", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1DepartureDateTime) {
      toast({ title: "Validation Error", description: "Please select departure date & time", variant: "destructive" });
      return false;
    }
    if (!formData.outbound1ArrivalDateTime) {
      toast({ title: "Validation Error", description: "Please select arrival date & time", variant: "destructive" });
      return false;
    }

    // Validate outbound flight 2 if 1-stop
    if (formData.outboundFlightType === '1-stop') {
      if (!formData.outbound2ToAirport) {
        toast({ title: "Validation Error", description: "Please select final destination airport", variant: "destructive" });
        return false;
      }
      if (!formData.outbound2Airline) {
        toast({ title: "Validation Error", description: "Please select airline for connecting flight", variant: "destructive" });
        return false;
      }
      if (!formData.outbound2FlightNumber) {
        toast({ title: "Validation Error", description: "Please enter flight number for connecting flight", variant: "destructive" });
        return false;
      }
      if (!formData.outbound2DepartureDateTime || !formData.outbound2ArrivalDateTime) {
        toast({ title: "Validation Error", description: "Please enter date & time for connecting flight", variant: "destructive" });
        return false;
      }
      if (!formData.outbound2FromTerminal || !formData.outbound2ToTerminal) {
        toast({ title: "Validation Error", description: "Please select terminals for connecting flight", variant: "destructive" });
        return false;
      }
    }

    // Validate return flight if round-trip
    if (formData.tripType === 'round-trip') {
      if (!formData.return1FromAirport || !formData.return1ToAirport) {
        toast({ title: "Validation Error", description: "Please select return flight airports", variant: "destructive" });
        return false;
      }
      if (!formData.return1Airline || !formData.return1FlightNumber) {
        toast({ title: "Validation Error", description: "Please enter return flight details", variant: "destructive" });
        return false;
      }
      if (!formData.return1DepartureDateTime || !formData.return1ArrivalDateTime) {
        toast({ title: "Validation Error", description: "Please enter return flight date & time", variant: "destructive" });
        return false;
      }
      if (!formData.return1FromTerminal || !formData.return1ToTerminal) {
        toast({ title: "Validation Error", description: "Please select return flight terminals", variant: "destructive" });
        return false;
      }

      // Return flight 2 if 1-stop
      if (formData.returnFlightType === '1-stop') {
        if (!formData.return2ToAirport || !formData.return2Airline || !formData.return2FlightNumber) {
          toast({ title: "Validation Error", description: "Please complete return connecting flight details", variant: "destructive" });
          return false;
        }
        if (!formData.return2DepartureDateTime || !formData.return2ArrivalDateTime) {
          toast({ title: "Validation Error", description: "Please enter return connecting flight date & time", variant: "destructive" });
          return false;
        }
        if (!formData.return2FromTerminal || !formData.return2ToTerminal) {
          toast({ title: "Validation Error", description: "Please select return connecting flight terminals", variant: "destructive" });
          return false;
        }
      }
    }

    return true;
  };

  const createFlightLeg = (
    airline: string,
    flightNumber: string,
    fromAirport: string,
    toAirport: string,
    fromTerminal: string,
    toTerminal: string,
    departureDateTime: Date,
    arrivalDateTime: Date
  ): FlightLeg => {
    const fromAirportData = getAirportByCode(fromAirport);
    const toAirportData = getAirportByCode(toAirport);
    
    return {
      airline,
      flightNumber: `${getAirlineCode(airline)} - ${flightNumber}`,
      fareType: "Economy",
      fromAirport,
      toAirport,
      fromTerminal,
      toTerminal,
      departureDateTime,
      arrivalDateTime,
      fromTz: fromAirportData?.tz || 0,
      toTz: toAirportData?.tz || 0,
    };
  };

  const generateItinerary = () => {
    if (!validateForm()) return;

    // Use custom PNR if enabled, else auto-generate
    const pnr = formData.useCustomPNR && formData.customPNR.trim() ? formData.customPNR.trim().toUpperCase() : generateRandomPNR();
    const returnPnr = formData.tripType === 'round-trip' ? (formData.useCustomPNR && formData.customPNR.trim() ? formData.customPNR.trim().toUpperCase() : generateRandomPNR()) : undefined;

    // Build outbound flight
    const outboundLeg1 = createFlightLeg(
      formData.outbound1Airline,
      formData.outbound1FlightNumber,
      formData.outbound1FromAirport,
      formData.outbound1ToAirport,
      formData.outbound1FromTerminal,
      formData.outbound1ToTerminal,
      formData.outbound1DepartureDateTime!,
      formData.outbound1ArrivalDateTime!
    );

    let outboundLeg2: FlightLeg | undefined;
    if (formData.outboundFlightType === '1-stop') {
      outboundLeg2 = createFlightLeg(
        formData.outbound2Airline,
        formData.outbound2FlightNumber,
        formData.outbound2FromAirport || formData.outbound1ToAirport,
        formData.outbound2ToAirport,
        formData.outbound2FromTerminal,
        formData.outbound2ToTerminal,
        formData.outbound2DepartureDateTime!,
        formData.outbound2ArrivalDateTime!
      );
    }

    // Build return flight if round-trip
    let returnSegment;
    if (formData.tripType === 'round-trip') {
      const returnLeg1 = createFlightLeg(
        formData.return1Airline,
        formData.return1FlightNumber,
        formData.return1FromAirport,
        formData.return1ToAirport,
        formData.return1FromTerminal,
        formData.return1ToTerminal,
        formData.return1DepartureDateTime!,
        formData.return1ArrivalDateTime!
      );

      let returnLeg2: FlightLeg | undefined;
      if (formData.returnFlightType === '1-stop') {
        returnLeg2 = createFlightLeg(
          formData.return2Airline,
          formData.return2FlightNumber,
          formData.return2FromAirport || formData.return1ToAirport,
          formData.return2ToAirport,
          formData.return2FromTerminal,
          formData.return2ToTerminal,
          formData.return2DepartureDateTime!,
          formData.return2ArrivalDateTime!
        );
      }

      returnSegment = {
        leg1: returnLeg1,
        leg2: returnLeg2,
        flightType: formData.returnFlightType,
      };
    }

    const data: ItineraryData = {
      passengers: formData.passengers,
      tripType: formData.tripType,
      outbound: {
        leg1: outboundLeg1,
        leg2: outboundLeg2,
        flightType: formData.outboundFlightType,
      },
      return: returnSegment,
      cabinBaggage: formData.cabinBaggage,
      checkinBaggage: formData.checkinBaggage,
      pnr,
      returnPnr,
      showFare: formData.showFare,
      totalFare: formData.showFare ? parseInt(formData.totalFare) || 0 : undefined,
    };

    setItineraryData(data);
    setShowPreview(true);
  };

  const handleEdit = () => {
    setShowPreview(false);
  };

  const handlePrint = () => {
    window.print();
  };

  // Auto-populate return airports when outbound airports change
  const handleOutbound1ToAirportChange = (value: string) => {
    updateFormData({ 
      outbound1ToAirport: value,
      outbound2FromAirport: value, // Auto-populate connecting flight
    });
    
    // If round-trip, set return flight from airport
    if (formData.tripType === 'round-trip') {
      updateFormData({ return1FromAirport: value });
    }
  };

  const handleOutbound1FromAirportChange = (value: string) => {
    updateFormData({ outbound1FromAirport: value });
    
    // If round-trip, set return flight to airport
    if (formData.tripType === 'round-trip') {
      updateFormData({ return1ToAirport: value });
    }
  };

  if (showPreview && itineraryData) {
    return (
      <div className="min-h-screen bg-white py-8 px-4">
        <ItineraryPreview
          data={itineraryData}
          onEdit={handleEdit}
          onPrint={handlePrint}
        />
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="no-print py-8 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-3 mb-4">
            <div className="p-3 bg-white/20 rounded-xl">
              <Plane className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-white">
              Flight Itinerary Generator
            </h1>
          </div>
          <p className="text-white/80 text-lg">
            Create professional, print-ready flight itineraries
          </p>
        </div>
      </header>

      {/* Form */}
      <main className="no-print pb-12 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="glass-card rounded-2xl p-6 md:p-8 shadow-xl">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                generateItinerary();
              }}
              className="space-y-8"
            >
              {/* Trip Type Toggle */}
              <div className="flex justify-center">
                <div className="trip-type-toggle">
                  <button
                    type="button"
                    className={cn("trip-type-btn", formData.tripType === 'one-way' && "active")}
                    onClick={() => updateFormData({ tripType: 'one-way' })}
                  >
                    One Way
                  </button>
                  <button
                    type="button"
                    className={cn("trip-type-btn", formData.tripType === 'round-trip' && "active")}
                    onClick={() => updateFormData({ tripType: 'round-trip' })}
                  >
                    Round Trip
                  </button>
                </div>
              </div>

              {/* Passenger Section */}
              <PassengerSection
                passengers={formData.passengers}
                onPassengersChange={(passengers) => updateFormData({ passengers })}
              />

              {/* Baggage Section */}
              <BaggageSection
                cabinBaggage={formData.cabinBaggage}
                onCabinBaggageChange={(cabinBaggage) => updateFormData({ cabinBaggage })}
                checkinBaggage={formData.checkinBaggage}
                onCheckinBaggageChange={(checkinBaggage) => updateFormData({ checkinBaggage })}
              />

              {/* Outbound Flight */}
              <FlightSection
                title="Outbound Flight"
                flightType={formData.outboundFlightType}
                onFlightTypeChange={(outboundFlightType) => updateFormData({ outboundFlightType })}
                fromAirport1={formData.outbound1FromAirport}
                onFromAirport1Change={handleOutbound1FromAirportChange}
                toAirport1={formData.outbound1ToAirport}
                onToAirport1Change={handleOutbound1ToAirportChange}
                fromTerminal1={formData.outbound1FromTerminal}
                onFromTerminal1Change={(outbound1FromTerminal) => updateFormData({ outbound1FromTerminal })}
                toTerminal1={formData.outbound1ToTerminal}
                onToTerminal1Change={(outbound1ToTerminal) => updateFormData({ outbound1ToTerminal })}
                airline1={formData.outbound1Airline}
                onAirline1Change={(outbound1Airline) => updateFormData({ outbound1Airline })}
                flightNumber1={formData.outbound1FlightNumber}
                onFlightNumber1Change={(outbound1FlightNumber) => updateFormData({ outbound1FlightNumber })}
                departureDateTime1={formData.outbound1DepartureDateTime}
                onDepartureDateTime1Change={(outbound1DepartureDateTime) => updateFormData({ outbound1DepartureDateTime })}
                arrivalDateTime1={formData.outbound1ArrivalDateTime}
                onArrivalDateTime1Change={(outbound1ArrivalDateTime) => updateFormData({ outbound1ArrivalDateTime })}
                fromAirport2={formData.outbound2FromAirport}
                onFromAirport2Change={(outbound2FromAirport) => updateFormData({ outbound2FromAirport })}
                toAirport2={formData.outbound2ToAirport}
                onToAirport2Change={(outbound2ToAirport) => updateFormData({ outbound2ToAirport })}
                fromTerminal2={formData.outbound2FromTerminal}
                onFromTerminal2Change={(outbound2FromTerminal) => updateFormData({ outbound2FromTerminal })}
                toTerminal2={formData.outbound2ToTerminal}
                onToTerminal2Change={(outbound2ToTerminal) => updateFormData({ outbound2ToTerminal })}
                airline2={formData.outbound2Airline}
                onAirline2Change={(outbound2Airline) => updateFormData({ outbound2Airline })}
                flightNumber2={formData.outbound2FlightNumber}
                onFlightNumber2Change={(outbound2FlightNumber) => updateFormData({ outbound2FlightNumber })}
                departureDateTime2={formData.outbound2DepartureDateTime}
                onDepartureDateTime2Change={(outbound2DepartureDateTime) => updateFormData({ outbound2DepartureDateTime })}
                arrivalDateTime2={formData.outbound2ArrivalDateTime}
                onArrivalDateTime2Change={(outbound2ArrivalDateTime) => updateFormData({ outbound2ArrivalDateTime })}
                onSwapAirports={handleSwapAirports}
              />

              {/* Return Flight (if round-trip) */}
              {formData.tripType === 'round-trip' && (
                <FlightSection
                  title="Return Flight"
                  isReturn
                  flightType={formData.returnFlightType}
                  onFlightTypeChange={(returnFlightType) => updateFormData({ returnFlightType })}
                  fromAirport1={formData.return1FromAirport}
                  onFromAirport1Change={(return1FromAirport) => updateFormData({ return1FromAirport })}
                  toAirport1={formData.return1ToAirport}
                  onToAirport1Change={(value) => {
                    updateFormData({ 
                      return1ToAirport: value,
                      return2FromAirport: value,
                    });
                  }}
                  fromTerminal1={formData.return1FromTerminal}
                  onFromTerminal1Change={(return1FromTerminal) => updateFormData({ return1FromTerminal })}
                  toTerminal1={formData.return1ToTerminal}
                  onToTerminal1Change={(return1ToTerminal) => updateFormData({ return1ToTerminal })}
                  airline1={formData.return1Airline}
                  onAirline1Change={(return1Airline) => updateFormData({ return1Airline })}
                  flightNumber1={formData.return1FlightNumber}
                  onFlightNumber1Change={(return1FlightNumber) => updateFormData({ return1FlightNumber })}
                  departureDateTime1={formData.return1DepartureDateTime}
                  onDepartureDateTime1Change={(return1DepartureDateTime) => updateFormData({ return1DepartureDateTime })}
                  arrivalDateTime1={formData.return1ArrivalDateTime}
                  onArrivalDateTime1Change={(return1ArrivalDateTime) => updateFormData({ return1ArrivalDateTime })}
                  fromAirport2={formData.return2FromAirport}
                  onFromAirport2Change={(return2FromAirport) => updateFormData({ return2FromAirport })}
                  toAirport2={formData.return2ToAirport}
                  onToAirport2Change={(return2ToAirport) => updateFormData({ return2ToAirport })}
                  fromTerminal2={formData.return2FromTerminal}
                  onFromTerminal2Change={(return2FromTerminal) => updateFormData({ return2FromTerminal })}
                  toTerminal2={formData.return2ToTerminal}
                  onToTerminal2Change={(return2ToTerminal) => updateFormData({ return2ToTerminal })}
                  airline2={formData.return2Airline}
                  onAirline2Change={(return2Airline) => updateFormData({ return2Airline })}
                  flightNumber2={formData.return2FlightNumber}
                  onFlightNumber2Change={(return2FlightNumber) => updateFormData({ return2FlightNumber })}
                  departureDateTime2={formData.return2DepartureDateTime}
                  onDepartureDateTime2Change={(return2DepartureDateTime) => updateFormData({ return2DepartureDateTime })}
                  arrivalDateTime2={formData.return2ArrivalDateTime}
                  onArrivalDateTime2Change={(return2ArrivalDateTime) => updateFormData({ return2ArrivalDateTime })}
                />
              )}

              {/* Fare Section (Optional) */}
              <FareSection
                showFare={formData.showFare}
                onShowFareChange={(showFare) => updateFormData({ showFare })}
                totalFare={formData.totalFare}
                onTotalFareChange={(totalFare) => updateFormData({ totalFare })}
              />

              {/* Custom PNR Option */}
              <div className="flex flex-col gap-2 pt-2">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={formData.useCustomPNR}
                    onChange={e => updateFormData({ useCustomPNR: e.target.checked, customPNR: e.target.checked ? formData.customPNR : '' })}
                    className="accent-indigo-600 w-5 h-5"
                  />
                  <span className="font-medium">Use custom PNR</span>
                </label>
                {formData.useCustomPNR && (
                  <input
                    type="text"
                    value={formData.customPNR}
                    onChange={e => updateFormData({ customPNR: e.target.value.replace(/[^A-Za-z0-9]/g, '').slice(0, 6) })}
                    placeholder="Enter 6-character PNR"
                    maxLength={6}
                    className="border rounded px-3 py-2 w-48 text-lg font-mono tracking-widest mt-1"
                  />
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  className="w-full h-14 text-lg font-semibold bg-gradient-to-r from-[hsl(246,80%,60%)] to-[hsl(280,70%,55%)] hover:opacity-90 transition-opacity"
                >
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Itinerary ✨
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
