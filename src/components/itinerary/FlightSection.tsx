import { Plane, ArrowLeftRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { AirportSelect } from "./AirportSelect";
import { AirlineSelect } from "./AirlineSelect";
import { DateTimePicker } from "./DateTimePicker";
import { terminals } from "@/data/airlines";
import { getAirlineCode } from "@/data/airlines";
import { cn } from "@/lib/utils";

interface FlightSectionProps {
  title: string;
  isReturn?: boolean;
  
  flightType: 'non-stop' | '1-stop';
  onFlightTypeChange: (type: 'non-stop' | '1-stop') => void;
  
  // Flight 1
  fromAirport1: string;
  onFromAirport1Change: (value: string) => void;
  toAirport1: string;
  onToAirport1Change: (value: string) => void;
  fromTerminal1: string;
  onFromTerminal1Change: (value: string) => void;
  toTerminal1: string;
  onToTerminal1Change: (value: string) => void;
  airline1: string;
  onAirline1Change: (value: string) => void;
  flightNumber1: string;
  onFlightNumber1Change: (value: string) => void;
  departureDateTime1: Date | null;
  onDepartureDateTime1Change: (value: Date | null) => void;
  arrivalDateTime1: Date | null;
  onArrivalDateTime1Change: (value: Date | null) => void;
  
  // Flight 2 (for 1-stop)
  fromAirport2: string;
  onFromAirport2Change: (value: string) => void;
  toAirport2: string;
  onToAirport2Change: (value: string) => void;
  fromTerminal2: string;
  onFromTerminal2Change: (value: string) => void;
  toTerminal2: string;
  onToTerminal2Change: (value: string) => void;
  airline2: string;
  onAirline2Change: (value: string) => void;
  flightNumber2: string;
  onFlightNumber2Change: (value: string) => void;
  departureDateTime2: Date | null;
  onDepartureDateTime2Change: (value: Date | null) => void;
  arrivalDateTime2: Date | null;
  onArrivalDateTime2Change: (value: Date | null) => void;
  
  onSwapAirports?: () => void;
}

export function FlightSection({
  title,
  isReturn = false,
  flightType,
  onFlightTypeChange,
  fromAirport1,
  onFromAirport1Change,
  toAirport1,
  onToAirport1Change,
  fromTerminal1,
  onFromTerminal1Change,
  toTerminal1,
  onToTerminal1Change,
  airline1,
  onAirline1Change,
  flightNumber1,
  onFlightNumber1Change,
  departureDateTime1,
  onDepartureDateTime1Change,
  arrivalDateTime1,
  onArrivalDateTime1Change,
  fromAirport2,
  onFromAirport2Change,
  toAirport2,
  onToAirport2Change,
  fromTerminal2,
  onFromTerminal2Change,
  toTerminal2,
  onToTerminal2Change,
  airline2,
  onAirline2Change,
  flightNumber2,
  onFlightNumber2Change,
  departureDateTime2,
  onDepartureDateTime2Change,
  arrivalDateTime2,
  onArrivalDateTime2Change,
  onSwapAirports,
}: FlightSectionProps) {
  // Auto-populate connecting flight departure airport when toAirport1 changes
  const handleToAirport1Change = (value: string) => {
    onToAirport1Change(value);
    if (flightType === '1-stop') {
      onFromAirport2Change(value);
    }
  };

  return (
    <div className="space-y-4">
      <div className="form-section-header flex items-center gap-3 p-4 rounded-lg text-white">
        <Plane className={cn("h-5 w-5", isReturn && "rotate-180")} />
        <h3 className="font-semibold text-lg">{title}</h3>
      </div>

      <div className="p-4 bg-card rounded-lg border space-y-6">
        {/* Flight Type Toggle */}
        <div className="flex items-center gap-4">
          <Label className="font-medium">Flight Type:</Label>
          <div className="flight-type-toggle">
            <button
              type="button"
              className={cn("flight-type-btn", flightType === 'non-stop' && "active")}
              onClick={() => onFlightTypeChange('non-stop')}
            >
              Non-stop
            </button>
            <button
              type="button"
              className={cn("flight-type-btn", flightType === '1-stop' && "active")}
              onClick={() => onFlightTypeChange('1-stop')}
            >
              1 Stop
            </button>
          </div>
        </div>

        {/* Flight Leg 1 */}
        <div className="space-y-4">
          <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
            {flightType === '1-stop' ? 'First Flight' : 'Flight Details'}
          </h4>
          
          {/* Airports */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
            <div className="space-y-2">
              <Label>From Airport</Label>
              <AirportSelect
                value={fromAirport1}
                onValueChange={onFromAirport1Change}
                placeholder="Select Departure Airport"
              />
            </div>
            
            {onSwapAirports && !isReturn && (
              <button
                type="button"
                className="swap-btn hidden md:flex"
                onClick={onSwapAirports}
                title="Swap airports"
              >
                <ArrowLeftRight className="h-4 w-4" />
              </button>
            )}
            
            <div className="space-y-2">
              <Label>To Airport</Label>
              <AirportSelect
                value={toAirport1}
                onValueChange={handleToAirport1Change}
                placeholder="Select Arrival Airport"
              />
            </div>
          </div>

          {/* Terminals */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Departure Terminal</Label>
              <Select value={fromTerminal1} onValueChange={onFromTerminal1Change}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select Terminal" />
                </SelectTrigger>
                <SelectContent>
                  {terminals.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label>Arrival Terminal</Label>
              <Select value={toTerminal1} onValueChange={onToTerminal1Change}>
                <SelectTrigger className="h-12">
                  <SelectValue placeholder="Select Terminal" />
                </SelectTrigger>
                <SelectContent>
                  {terminals.map((t) => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Date & Time */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <DateTimePicker
              value={departureDateTime1}
              onChange={onDepartureDateTime1Change}
              label="Departure Date & Time"
            />
            <DateTimePicker
              value={arrivalDateTime1}
              onChange={onArrivalDateTime1Change}
              label="Arrival Date & Time"
            />
          </div>

          {/* Airline & Flight Number */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Airline</Label>
              <AirlineSelect
                value={airline1}
                onValueChange={onAirline1Change}
                placeholder="Select an Airline"
              />
            </div>
            <div className="space-y-2">
              <Label>Flight Number</Label>
              <div className="flex gap-2 items-center">
                <span className="h-12 px-3 flex items-center justify-center bg-muted rounded-md font-mono font-semibold min-w-[50px]">
                  {airline1 ? getAirlineCode(airline1) : '--'}
                </span>
                <span className="text-muted-foreground">-</span>
                <Input
                  placeholder="1234"
                  value={flightNumber1}
                  onChange={(e) => onFlightNumber1Change(e.target.value)}
                  className="h-12 flex-1"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Flight Leg 2 (1-stop) */}
        {flightType === '1-stop' && (
          <div className="space-y-4 pt-6 border-t border-dashed">
            <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wide">
              Connecting Flight
            </h4>
            
            {/* Airports */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>From Airport (Layover)</Label>
                <AirportSelect
                  value={fromAirport2}
                  onValueChange={onFromAirport2Change}
                  placeholder="Select Layover Airport"
                />
              </div>
              <div className="space-y-2">
                <Label>To Airport (Final)</Label>
                <AirportSelect
                  value={toAirport2}
                  onValueChange={onToAirport2Change}
                  placeholder="Select Final Airport"
                />
              </div>
            </div>

            {/* Terminals */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Departure Terminal</Label>
                <Select value={fromTerminal2} onValueChange={onFromTerminal2Change}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Terminal" />
                  </SelectTrigger>
                  <SelectContent>
                    {terminals.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Arrival Terminal</Label>
                <Select value={toTerminal2} onValueChange={onToTerminal2Change}>
                  <SelectTrigger className="h-12">
                    <SelectValue placeholder="Select Terminal" />
                  </SelectTrigger>
                  <SelectContent>
                    {terminals.map((t) => (
                      <SelectItem key={t} value={t}>{t}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Date & Time */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <DateTimePicker
                value={departureDateTime2}
                onChange={onDepartureDateTime2Change}
                label="Departure Date & Time"
              />
              <DateTimePicker
                value={arrivalDateTime2}
                onChange={onArrivalDateTime2Change}
                label="Arrival Date & Time"
              />
            </div>

            {/* Airline & Flight Number */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Airline</Label>
                <AirlineSelect
                  value={airline2}
                  onValueChange={onAirline2Change}
                  placeholder="Select an Airline"
                />
              </div>
              <div className="space-y-2">
                <Label>Flight Number</Label>
                <div className="flex gap-2 items-center">
                  <span className="h-12 px-3 flex items-center justify-center bg-muted rounded-md font-mono font-semibold min-w-[50px]">
                    {airline2 ? getAirlineCode(airline2) : '--'}
                  </span>
                  <span className="text-muted-foreground">-</span>
                  <Input
                    placeholder="5678"
                    value={flightNumber2}
                    onChange={(e) => onFlightNumber2Change(e.target.value)}
                    className="h-12 flex-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
