import { Luggage } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface BaggageSectionProps {
  cabinBaggage: string;
  onCabinBaggageChange: (value: string) => void;
  checkinBaggage: string;
  onCheckinBaggageChange: (value: string) => void;
}

export function BaggageSection({
  cabinBaggage,
  onCabinBaggageChange,
  checkinBaggage,
  onCheckinBaggageChange,
}: BaggageSectionProps) {
  return (
    <div className="space-y-4">
      <div className="form-section-header flex items-center gap-3 p-4 rounded-lg text-white">
        <Luggage className="h-5 w-5" />
        <h3 className="font-semibold text-lg">Baggage Allowance</h3>
      </div>

      <div className="p-4 bg-card rounded-lg border">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="cabin-baggage">Cabin Baggage</Label>
            <Input
              id="cabin-baggage"
              placeholder="7kg"
              value={cabinBaggage}
              onChange={(e) => onCabinBaggageChange(e.target.value)}
              className="h-12"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="checkin-baggage">Check-in Baggage</Label>
            <Input
              id="checkin-baggage"
              placeholder="20kg"
              value={checkinBaggage}
              onChange={(e) => onCheckinBaggageChange(e.target.value)}
              className="h-12"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
