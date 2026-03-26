import { useState, useMemo } from "react";
import { Check, ChevronsUpDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { airports, Airport } from "@/data/airports";

interface AirportSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function AirportSelect({
  value,
  onValueChange,
  placeholder = "Select airport",
  disabled = false,
}: AirportSelectProps) {
  const [open, setOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const selectedAirport = useMemo(() => {
    for (const country of Object.values(airports)) {
      const airport = country.find((a) => a.value === value);
      if (airport) return airport;
    }
    return null;
  }, [value]);

  const filteredAirports = useMemo(() => {
    if (!searchQuery) return airports;
    
    const query = searchQuery.toLowerCase();
    const filtered: { [key: string]: Airport[] } = {};
    
    for (const [country, airportList] of Object.entries(airports)) {
      const matchedAirports = airportList.filter(
        (airport) =>
          airport.label.toLowerCase().includes(query) ||
          airport.value.toLowerCase().includes(query) ||
          airport.fullName.toLowerCase().includes(query)
      );
      if (matchedAirports.length > 0) {
        filtered[country] = matchedAirports;
      }
    }
    
    return filtered;
  }, [searchQuery]);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between h-12 text-left font-normal"
          disabled={disabled}
        >
          {selectedAirport ? (
            <span className="truncate">{selectedAirport.label}</span>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[350px] p-0" align="start">
        <Command shouldFilter={false}>
          <div className="flex items-center border-b px-3">
            <Search className="mr-2 h-4 w-4 shrink-0 opacity-50" />
            <input
              className="flex h-11 w-full rounded-md bg-transparent py-3 text-sm outline-none placeholder:text-muted-foreground"
              placeholder="Search airports..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <CommandList className="max-h-[300px]">
            <CommandEmpty>No airport found.</CommandEmpty>
            {Object.entries(filteredAirports).map(([country, airportList]) => (
              <CommandGroup key={country} heading={country}>
                {airportList.map((airport) => (
                  <CommandItem
                    key={airport.value}
                    value={airport.value}
                    onSelect={() => {
                      onValueChange(airport.value);
                      setOpen(false);
                      setSearchQuery("");
                    }}
                    className="cursor-pointer"
                  >
                    <Check
                      className={cn(
                        "mr-2 h-4 w-4",
                        value === airport.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    <div className="flex flex-col">
                      <span className="font-medium">{airport.label}</span>
                      <span className="text-xs text-muted-foreground truncate max-w-[280px]">
                        {airport.fullName}
                      </span>
                    </div>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
