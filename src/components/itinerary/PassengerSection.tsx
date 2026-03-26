import { Users, Plus, X } from "lucide-react";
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
import { passengerTitles } from "@/data/airlines";
import { Passenger } from "@/types/itinerary";

interface PassengerSectionProps {
  passengers: Passenger[];
  onPassengersChange: (passengers: Passenger[]) => void;
}

export function PassengerSection({
  passengers,
  onPassengersChange,
}: PassengerSectionProps) {
  const addPassenger = () => {
    if (passengers.length < 6) {
      onPassengersChange([...passengers, { title: "", name: "" }]);
    }
  };

  const removePassenger = (index: number) => {
    if (passengers.length > 1) {
      onPassengersChange(passengers.filter((_, i) => i !== index));
    }
  };

  const updatePassenger = (index: number, field: keyof Passenger, value: string) => {
    const updated = [...passengers];
    updated[index] = { ...updated[index], [field]: value };
    onPassengersChange(updated);
  };

  return (
    <div className="space-y-4">
      <div className="form-section-header flex items-center gap-3 p-4 rounded-lg text-white">
        <Users className="h-5 w-5" />
        <h3 className="font-semibold text-lg">Passenger Details</h3>
        <span className="ml-auto text-sm opacity-80">
          {passengers.length} of 6 passengers
        </span>
      </div>

      <div className="space-y-4 p-4 bg-card rounded-lg border">
        {passengers.map((passenger, index) => (
          <div
            key={index}
            className="grid grid-cols-1 md:grid-cols-[140px_1fr_auto] gap-4 items-end"
          >
            <div className="space-y-2">
              <Label htmlFor={`title-${index}`}>Title</Label>
              <Select
                value={passenger.title}
                onValueChange={(value) => updatePassenger(index, "title", value)}
              >
                <SelectTrigger id={`title-${index}`} className="h-12">
                  <SelectValue placeholder="Title" />
                </SelectTrigger>
                <SelectContent>
                  {passengerTitles.map((title) => (
                    <SelectItem key={title} value={title}>
                      {title}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor={`name-${index}`}>
                Full Name (Passenger {index + 1})
              </Label>
              <Input
                id={`name-${index}`}
                placeholder={`Full Name (Passenger ${index + 1})`}
                value={passenger.name}
                onChange={(e) => updatePassenger(index, "name", e.target.value)}
                className="h-12"
              />
            </div>

            {passengers.length > 1 && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removePassenger(index)}
                className="text-destructive hover:text-destructive hover:bg-destructive/10"
              >
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>
        ))}

        {passengers.length < 6 && (
          <Button
            type="button"
            variant="outline"
            onClick={addPassenger}
            className="w-full mt-2"
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Passenger
          </Button>
        )}
      </div>
    </div>
  );
}
