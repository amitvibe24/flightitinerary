import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useState } from "react";

interface DateTimePickerProps {
  value: Date | null;
  onChange: (date: Date | null) => void;
  label: string;
  placeholder?: string;
}

export function DateTimePicker({
  value,
  onChange,
  label,
  placeholder = "Select date & time",
}: DateTimePickerProps) {
  // Date part
  const dateValue = value ? format(value, "yyyy-MM-dd") : "";
  // Time part
  const timeValue = value ? format(value, "HH:mm") : "";

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const dateStr = e.target.value;
    if (!dateStr) {
      onChange(null);
      return;
    }
    const [year, month, day] = dateStr.split("-").map(Number);
    let newDate = value ? new Date(value) : new Date();
    newDate.setFullYear(year, month - 1, day);
    // If time is set, preserve it; else default to 12:00
    if (timeValue) {
      const [hours, minutes] = timeValue.split(":").map(Number);
      newDate.setHours(hours, minutes);
    } else {
      newDate.setHours(12, 0);
    }
    onChange(newDate);
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const timeStr = e.target.value;
    if (!timeStr) {
      // Don't clear date if time is empty
      return;
    }
    if (!value) return;
    const [hours, minutes] = timeStr.split(":").map(Number);
    const newDate = new Date(value);
    newDate.setHours(hours, minutes);
    onChange(newDate);
  };

  return (
    <div className="space-y-2">
      <Label>{label}</Label>
      <div className="flex flex-col gap-2">
        <input
          type="date"
          value={dateValue}
          onChange={handleDateChange}
          className="border rounded px-3 py-2 w-full h-12 text-lg"
          placeholder="Select date"
        />
        <input
          type="time"
          value={timeValue}
          onChange={handleTimeChange}
          className="border rounded px-3 py-2 w-full h-12 text-lg"
          placeholder="Select time"
        />
      </div>
    </div>
  );
}
