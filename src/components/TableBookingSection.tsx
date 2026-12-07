import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, MapPin, MessageCircle, Users } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { UI_COPY } from '../data/translations';
import { Language, SeatingArea, TableBooking } from '../types/cafe';

interface TableBookingSectionProps {
  lang: Language;
  defaultName: string;
  defaultPhone: string;
  bookings: TableBooking[];
  isOnline: boolean;
  onCreateBooking: (booking: Omit<TableBooking, 'id' | 'createdAt' | 'status'>) => TableBooking;
}

const TIME_SLOTS = [
  '4:30 PM',
  '5:30 PM',
  '6:30 PM',
  '7:30 PM',
  '8:30 PM',
  '9:30 PM',
  '10:30 PM',
  '11:30 PM',
  '12:15 AM',
];

export const TableBookingSection: React.FC<TableBookingSectionProps> = ({
  lang,
  defaultName,
  defaultPhone,
  bookings,
  onCreateBooking,
}) => {
  const copy = UI_COPY[lang].bookingPage;
  const todayIso = new Date().toISOString().split('T')[0];

  const [guestName, setGuestName] = useState(defaultName);
  const [guestPhone, setGuestPhone] = useState(defaultPhone);
  const [date, setDate] = useState(todayIso);
  const [timeSlot, setTimeSlot] = useState('8:30 PM');
  const [guests, setGuests] = useState(4);
  const [seatingArea, setSeatingArea] = useState<SeatingArea>('outdoor');
  const [occasionNote, setOccasionNote] = useState('');
  const [lastBooked, setLastBooked] = useState<TableBooking | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || guestPhone.trim().length < 7) {
      setErrorMsg(
        lang === 'ur'
          ? 'براہ کرم نام اور درست موبائل نمبر درج کریں۔'
          : 'Please provide your full name and a valid mobile number.'
      );
      return;
    }
    setErrorMsg('');
    const created = onCreateBooking({
      guestName: guestName.trim(),
      guestPhone: guestPhone.trim(),
      date,
      timeSlot,
      guests,
      seatingArea,
      occasionNote: occasionNote.trim(),
    });
    setLastBooked(created);
    setOccasionNote('');
  };

  const whatsappBookingUrl = (b?: TableBooking | null) => {
    const target = b || {
      guestName: guestName || 'Guest',
      guestPhone: guestPhone || '',
      date,
      timeSlot,
      guests,
      seatingArea,
      occasionNote,
    };
    const areaLabel =
      target.seatingArea === 'outdoor'
        ? 'Outdoor Garden Patio'
        : target.seatingArea === 'family-indoor'
        ? 'Family Indoor Lounge'
        : 'CBG Sports Complex View';
    const text = `Assalam-o-Alaikum The Pavilion Cafe!\nI would like to reserve a table:\n• Name: ${target.guestName}\n• Phone: ${target.guestPhone}\n• Date: ${target.date}\n• Time: ${target.timeSlot}\n• Guests: ${target.guests}\n• Seating: ${areaLabel}${
      target.occasionNote ? `\n• Notes: ${target.occasionNote}` : ''
    }`;
    return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
  };

  return (
    <section className="bg-[#EAD4B2] py-12 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#3A1B0D]">
            {copy.title}
          </h1>
          <p className="text-sm text-[#593A23] mt-1.5">{copy.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Booking Form */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/60 p-6 sm:p-8 space-y-5 shadow-sm"
          >
            {errorMsg && (
              <div className="p-3 rounded-lg bg-[#8B2E1E]/10 border border-[#8B2E1E]/30 text-xs font-medium text-[#7B1E14]">
                {errorMsg}
              </div>
            )}

            {lastBooked && (
              <div className="p-4 rounded-xl bg-[#6D7D3B]/15 border border-[#6D7D3B]/40 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-5 h-5 text-[#495722] shrink-0 mt-0.5" />
                  <div className="text-xs text-[#2A1810]">
                    <p className="font-bold">
                      {lang === 'ur' ? 'ٹیبل بکنگ محفوظ ہو گئی!' : 'Reservation Saved!'} ({lastBooked.id})
                    </p>
                    <p className="text-[#4F3B27] mt-0.5 tabular-nums">
                      {lastBooked.date} · {lastBooked.timeSlot} · {lastBooked.guests}{' '}
                      {lang === 'ur' ? 'مہمان' : 'Guests'}
                    </p>
                  </div>
                </div>
                <a
                  href={whatsappBookingUrl(lastBooked)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#592B15] text-[#FBF3E6] text-xs font-semibold whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>{copy.confirmWhatsapp}</span>
                </a>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1.5">
                  {copy.guestName}
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="Ali Raza"
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2.5 text-sm text-[#2A1810] focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1.5">
                  {copy.guestPhone}
                </label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+92 300 1234567"
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2.5 text-sm text-[#2A1810] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1.5">
                  {copy.date}
                </label>
                <input
                  type="date"
                  required
                  min={todayIso}
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2.5 text-sm text-[#2A1810] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1.5">
                  {copy.timeSlot}
                </label>
                <select
                  value={timeSlot}
                  onChange={(e) => setTimeSlot(e.target.value)}
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2.5 text-sm text-[#2A1810] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4A2210] mb-1.5">
                  {copy.guests}
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2.5 text-sm text-[#2A1810] tabular-nums focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
                >
                  {[1, 2, 3, 4, 6, 8, 10, 12, 16].map((n) => (
                    <option key={n} value={n}>
                      {n} {lang === 'ur' ? 'افراد' : 'Guests'}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A2210] mb-2">
                {copy.seatingArea}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(
                  [
                    { id: 'outdoor', label: copy.outdoor },
                    { id: 'family-indoor', label: copy.familyIndoor },
                    { id: 'sports-view', label: copy.sportsView },
                  ] as const
                ).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSeatingArea(option.id)}
                    className={`px-3.5 py-2.5 rounded-lg text-xs font-semibold border transition-colors ${
                      seatingArea === option.id
                        ? 'bg-[#592B15] text-[#FBF3E6] border-[#592B15]'
                        : 'bg-[#FBF3E6] text-[#3A1B0D] border-[#C9A472] hover:bg-[#EAD4B2]'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4A2210] mb-1.5">
                {copy.notes}
              </label>
              <textarea
                rows={2}
                value={occasionNote}
                onChange={(e) => setOccasionNote(e.target.value)}
                placeholder={
                  lang === 'ur'
                    ? 'سالگرہ، فیملی ڈنر یا کوئی خاص فرمائش...'
                    : 'Birthday setup, high chair, quiet corner...'
                }
                className="w-full rounded-lg bg-[#FBF3E6] border border-[#C9A472] px-3.5 py-2 text-sm text-[#2A1810] focus:outline-none focus:ring-2 focus:ring-[#8E481F]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="submit"
                className="px-6 py-2.5 rounded-lg bg-[#592B15] hover:bg-[#3A1B0D] text-[#FBF3E6] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                {copy.confirmBooking}
              </button>
              <a
                href={whatsappBookingUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[#7A3E1D]/45 bg-[#FBF3E6] hover:bg-white text-[#3A1B0D] text-sm font-semibold transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#592B15]" />
                <span>{copy.confirmWhatsapp}</span>
              </a>
            </div>
          </form>

          {/* Right Column: Cafe Seating Info + Saved Reservations */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl bg-[#4B220F] text-[#FBF3E6] p-6 space-y-4">
              <h2 className="font-display text-2xl font-bold">{CAFE_INFO.name}</h2>
              <div className="space-y-2.5 text-xs text-[#E9D1AB]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#F3E2C5] shrink-0 mt-0.5" />
                  <span>{lang === 'ur' ? CAFE_INFO.addressUr : CAFE_INFO.addressEn}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Clock className="w-4 h-4 text-[#F3E2C5] shrink-0" />
                  <span>{lang === 'ur' ? CAFE_INFO.timingUr : CAFE_INFO.timingEn}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Users className="w-4 h-4 text-[#F3E2C5] shrink-0" />
                  <span>
                    {lang === 'ur'
                      ? 'آؤٹ ڈور سیٹنگ · فیملی فرینڈلی · لنچ اور ڈنر'
                      : 'Outdoor Seating · Family Friendly · Lunch & Dinner'}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-[#F4E4C8] border border-[#C9A472]/50 p-6 space-y-3">
              <h3 className="text-sm font-bold text-[#3A1B0D]">{copy.recentBookings}</h3>
              {bookings.length === 0 ? (
                <p className="text-xs text-[#6B4A31]">
                  {lang === 'ur'
                    ? 'ابھی کوئی ٹیبل بکنگ محفوظ نہیں ہے۔'
                    : 'No table reservations recorded yet.'}
                </p>
              ) : (
                <div className="space-y-3">
                  {bookings.slice(0, 4).map((b) => (
                    <div
                      key={b.id}
                      className="rounded-xl bg-[#FBF3E6] border border-[#C9A472]/40 p-3.5 text-xs space-y-1"
                    >
                      <div className="flex items-center justify-between font-semibold text-[#2A1810]">
                        <span>{b.guestName}</span>
                        <span className="tabular-nums text-[#7A3E1D]">{b.id}</span>
                      </div>
                      <div className="flex items-center gap-2 text-[#5C3D25] tabular-nums">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>
                          {b.date} · {b.timeSlot} · {b.guests} guests
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
