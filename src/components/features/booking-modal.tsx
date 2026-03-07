"use client";

import * as React from "react";
import { format, startOfWeek, startOfMonth, addDays } from "date-fns";
import { es } from "date-fns/locale";
import { CalendarIcon, MessageCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea"; // Need to install textarea or use Input? Spec says "Mensaje (opcional)". Textarea is better.
import { COUNTRY_CODES } from "@/lib/constants";

interface BookingModalProps {
  trigger?: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}

export function BookingModal({
  trigger,
  open,
  onOpenChange,
}: BookingModalProps) {
  const today = new Date();
  const currentWeekStart = startOfWeek(today, { locale: es });
  const currentMonthStart = startOfMonth(today);
  const maxDate = addDays(today, 60);
  const maxMonthEnd = startOfMonth(maxDate);
  const [date, setDate] = React.useState<Date>();
  const [month, setMonth] = React.useState<Date>(currentMonthStart);
  const [countryCode, setCountryCode] = React.useState("+56");
  const [phoneNumber, setPhoneNumber] = React.useState("");
  const [name, setName] = React.useState("");
  const [message, setMessage] = React.useState("");
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);
  const [isCountrySelectOpen, setIsCountrySelectOpen] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !name || !phoneNumber) return;

    const formattedDate = format(date, "dd/MM/yyyy", { locale: es });
    const formattedPhone = `${countryCode} ${phoneNumber}`;
    const waMessage = `Hola José, consulto por disponibilidad:

Nombre: ${name}
Fecha: ${formattedDate}
Teléfono: ${formattedPhone}
Mensaje: ${message || "Sin mensaje"}

Gracias!`;

    const encodedMessage = encodeURIComponent(waMessage);
    const waUrl = `https://wa.me/56963120246?text=${encodedMessage}`;

    window.open(waUrl, "_blank");
  };

  const handleSelect = (newDate: Date | undefined) => {
    setDate(newDate);
    if (newDate) {
      setMonth(newDate);
      setIsCalendarOpen(false);
    }
  };

  const isDateDisabled = (date: Date) => {
    const day = new Date(date);
    day.setHours(0, 0, 0, 0);
    const todayStart = new Date(today);
    todayStart.setHours(0, 0, 0, 0);
    return day < todayStart || day > maxDate;
  };

  const handleMonthChange = (nextMonth: Date) => {
    const nextMonthStart = startOfMonth(nextMonth);
    if (nextMonthStart < currentMonthStart) {
      setMonth(currentMonthStart);
      return;
    }
    if (nextMonthStart > maxMonthEnd) {
      setMonth(maxMonthEnd);
      return;
    }
    setMonth(nextMonthStart);
  };

  const formatPhoneNumber = (value: string) => {
    const digits = value.replace(/\D/g, "").slice(0, 9);
    if (digits.length <= 1) {
      return digits;
    }
    if (digits.length <= 5) {
      return `${digits.slice(0, 1)} ${digits.slice(1)}`;
    }
    return `${digits.slice(0, 1)} ${digits.slice(1, 5)} ${digits.slice(5)}`;
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent
        className="sm:max-w-[425px] bg-[var(--color-bg)] text-[var(--color-text)] border-[var(--color-border)]"
        onInteractOutside={(event) => {
          if (isCountrySelectOpen) {
            const target = event.target as HTMLElement;
            if (target.closest("[data-slot='dialog-content']")) {
              event.preventDefault();
            }
          }
        }}
      >
        <DialogHeader>
          <DialogTitle className="font-display text-2xl uppercase tracking-wide">
            Agendar Cita
          </DialogTitle>
          <DialogDescription className="font-serif italic text-[var(--color-muted)]">
            Completa tus datos para consultar disponibilidad.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="grid gap-6 py-4">
          {/* Nombre */}
          <div className="grid gap-2">
            <Label
              htmlFor="name"
              className="font-display uppercase text-xs tracking-wider"
            >
              Nombre
            </Label>
            <Input
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nombre Apellido"
              className="font-serif"
              required
            />
          </div>

          {/* Teléfono */}
          <div className="grid gap-2">
            <Label
              htmlFor="phone"
              className="font-display uppercase text-xs tracking-wider"
            >
              Teléfono
            </Label>
            <div className="flex gap-2">
              <Select
                value={countryCode}
                onValueChange={setCountryCode}
                open={isCountrySelectOpen}
                onOpenChange={setIsCountrySelectOpen}
              >
                <SelectTrigger className="w-[128px] font-serif text-base shrink-0">
                  <SelectValue placeholder="+56" />
                </SelectTrigger>
                <SelectContent
                  position="popper"
                  className="w-[var(--radix-select-trigger-width)] min-w-[var(--radix-select-trigger-width)] max-h-[220px] font-serif"
                >
                  {COUNTRY_CODES.map((item) => (
                    <SelectItem
                      key={`${item.code}-${item.country}`}
                      value={item.code}
                      className="text-base"
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.flag}</span>
                        <span>{item.code}</span>
                      </span>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Input
                id="phone"
                value={phoneNumber}
                onChange={(e) =>
                  setPhoneNumber(formatPhoneNumber(e.target.value))
                }
                placeholder="9 1234 5678"
                className="font-serif flex-1"
                type="tel"
                required
              />
            </div>
          </div>

          {/* Fecha */}
          <div className="grid gap-2">
            <Label className="font-display uppercase text-xs tracking-wider">
              Fecha
            </Label>
            <Popover open={isCalendarOpen} onOpenChange={setIsCalendarOpen}>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className={cn(
                    "w-full justify-start text-left font-normal font-serif",
                    !date && "text-muted-foreground",
                  )}
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? (
                    format(date, "dd/MM/yyyy", { locale: es })
                  ) : (
                    <span>Seleccionar fecha</span>
                  )}
                </Button>
              </PopoverTrigger>
              <PopoverContent
                className="w-auto p-0 bg-[var(--color-bg)] border-[var(--color-border)]"
                align="start"
              >
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={handleSelect}
                  month={month}
                  onMonthChange={handleMonthChange}
                  initialFocus
                  locale={es}
                  disabled={isDateDisabled}
                  fromDate={currentMonthStart}
                  toDate={maxDate}
                  startMonth={currentMonthStart}
                  endMonth={maxMonthEnd}
                  hidden={{ before: currentWeekStart }}
                />
              </PopoverContent>
            </Popover>
          </div>

          {/* Mensaje */}
          <div className="grid gap-2">
            <Label
              htmlFor="message"
              className="font-display uppercase text-xs tracking-wider"
            >
              Mensaje (Opcional)
            </Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Alguna preferencia de horario..."
              className="font-serif resize-none"
            />
          </div>

          <Button
            type="submit"
            className="w-full bg-[var(--color-accent)] hover:bg-[var(--color-accent-hover)] text-white font-display uppercase tracking-wider"
          >
            <MessageCircle className="mr-2 h-4 w-4" />
            Enviar WhatsApp
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
