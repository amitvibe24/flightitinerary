import { useState, useMemo } from "react";
import { Check, ChevronsUpDown, Plane } from "lucide-react";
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
import { airlineCodes, getAirlineNames } from "@/data/airlines";

interface AirlineSelectProps {
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

export function AirlineSelect({
  value,
  onValueChange,
  placeholder = "Select airline",
  disabled = false,
}: AirlineSelectProps) {
  const [open, setOpen] = useState(false);
  const airlines = getAirlineNames();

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
          {value ? (
            <span className="flex items-center gap-2">
              <Plane className="h-4 w-4 text-primary" />
              <span className="truncate">{value}</span>
              <span className="text-muted-foreground">({airlineCodes[value]})</span>
            </span>
          ) : (
            <span className="text-muted-foreground">{placeholder}</span>
          )}
          <ChevronsUpDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[300px] p-0" align="start">
        <Command>
          <CommandInput placeholder="Search airlines..." />
          <CommandList className="max-h-[300px]">
            <CommandEmpty>No airline found.</CommandEmpty>
            <CommandGroup>
              {airlines.map((airline) => (
                <CommandItem
                  key={airline}
                  value={airline}
                  onSelect={() => {
                    onValueChange(airline);
                    setOpen(false);
                  }}
                  className="cursor-pointer"
                >
                  <Check
                    className={cn(
                      "mr-2 h-4 w-4",
                      value === airline ? "opacity-100" : "opacity-0"
                    )}
                  />
                  <span className="flex-1">{airline}</span>
                  <span className="text-muted-foreground text-sm">
                    {airlineCodes[airline]}
                  </span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
