import { IndianRupee } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

interface FareSectionProps {
  showFare: boolean;
  onShowFareChange: (show: boolean) => void;
  totalFare: string;
  onTotalFareChange: (fare: string) => void;
}

export function FareSection({
  showFare,
  onShowFareChange,
  totalFare,
  onTotalFareChange,
}: FareSectionProps) {
  const handleFareChange = (value: string) => {
    // Only allow numbers
    const numericValue = value.replace(/[^0-9]/g, "");
    onTotalFareChange(numericValue);
  };

  const formatDisplayValue = (value: string): string => {
    if (!value) return "";
    const num = parseInt(value, 10);
    if (isNaN(num)) return "";
    return num.toLocaleString("en-IN");
  };

  return (
    <div className="space-y-4">
      <div className="form-section-header flex items-center gap-3 p-4 rounded-lg text-white">
        <IndianRupee className="h-5 w-5" />
        <h3 className="font-semibold text-lg">Fare Details</h3>
        <span className="text-sm opacity-80 ml-2">(Optional)</span>
        <div className="ml-auto flex items-center gap-2">
          <Label htmlFor="show-fare" className="text-white text-sm cursor-pointer">
            Show on Itinerary
          </Label>
          <Switch
            id="show-fare"
            checked={showFare}
            onCheckedChange={onShowFareChange}
          />
        </div>
      </div>

      {showFare && (
        <div className="p-4 bg-card rounded-lg border">
          <div className="space-y-2 max-w-md">
            <Label htmlFor="total-fare">Total Fare (₹ INR)</Label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-medium">
                ₹
              </span>
              <Input
                id="total-fare"
                placeholder="15,500"
                value={formatDisplayValue(totalFare)}
                onChange={(e) => handleFareChange(e.target.value.replace(/,/g, ""))}
                className="h-12 pl-8 text-lg font-semibold"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Enter the total fare amount. This will be displayed on the itinerary for all passengers.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
