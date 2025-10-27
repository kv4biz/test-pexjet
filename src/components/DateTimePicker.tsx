"use client";

import { useState } from 'react';
import { Calendar as CalendarIcon, Clock } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Calendar } from './ui/calendar';

interface DateTimePickerProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  showTime?: boolean;
  className?: string;
}

export function DateTimePicker({
  value,
  onChange,
  placeholder = 'Select date',
  showTime = false,
  className = '',
}: DateTimePickerProps) {
  const [date, setDate] = useState<Date | undefined>(value ? new Date(value) : undefined);
  const [time, setTime] = useState(value ? value.split('T')[1]?.slice(0, 5) || '12:00' : '12:00');

  const handleDateSelect = (selectedDate: Date | undefined) => {
    setDate(selectedDate);
    if (selectedDate) {
      const dateStr = selectedDate.toISOString().split('T')[0];
      onChange(showTime ? `${dateStr}T${time}` : dateStr);
    }
  };

  const handleTimeChange = (newTime: string) => {
    setTime(newTime);
    if (date) {
      const dateStr = date.toISOString().split('T')[0];
      onChange(`${dateStr}T${newTime}`);
    }
  };

  const displayValue = date
    ? showTime
      ? `${date.toLocaleDateString()} ${time}`
      : date.toLocaleDateString()
    : '';

  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          className={`w-full bg-white border-2 border-gray-300 text-[#0C0C0C] px-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors text-left flex items-center justify-between ${className}`}
        >
          <span className={displayValue ? 'text-[#0C0C0C]' : 'text-gray-500'}>
            {displayValue || placeholder}
          </span>
          <CalendarIcon className="w-5 h-5 text-gray-500" />
        </button>
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0 bg-white border-2 border-[#D4AF37]" align="start">
        <Calendar
          mode="single"
          selected={date}
          onSelect={handleDateSelect}
          initialFocus
          className="border-0"
        />
        {showTime && (
          <div className="p-3 border-t border-gray-200">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-gray-500" />
              <input
                type="time"
                value={time}
                onChange={(e) => handleTimeChange(e.target.value)}
                className="flex-1 bg-white border-2 border-gray-300 px-3 py-2 focus:border-[#D4AF37] focus:outline-none"
              />
            </div>
          </div>
        )}
      </PopoverContent>
    </Popover>
  );
}
