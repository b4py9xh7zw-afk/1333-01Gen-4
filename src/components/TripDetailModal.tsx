import { useState } from 'react';
import {
  Plane,
  MapPin,
  Clock,
  User,
  Armchair,
  Luggage,
  MonitorSmartphone,
  Ticket,
  CheckCircle2,
} from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Modal from './Modal';
import { mockTripInfo } from '../data/mockData';

interface TripDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'detail' | 'checkin' | 'success';

const TripDetailModal = ({ isOpen, onClose }: TripDetailModalProps) => {
  const { t, language } = useLanguage();
  const m = t.modals.tripDetail;
  const trip = mockTripInfo;
  const [step, setStep] = useState<Step>('detail');
  const [selectedSeat, setSelectedSeat] = useState<string | null>(null);

  const handleClose = () => {
    setStep('detail');
    setSelectedSeat(null);
    onClose();
  };

  const statusConfig = {
    'on-time': { color: 'text-green-600', bg: 'bg-green-100', label: t.trip.status['on-time'] },
    delayed: { color: 'text-orange-600', bg: 'bg-orange-100', label: t.trip.status.delayed },
    boarding: { color: 'text-sky-600', bg: 'bg-sky-100', label: t.trip.status.boarding },
  };

  const status = statusConfig[trip.status];

  const seats = [
    ['3A', '3B', '3C', '3D', '3E', '3F'],
    ['4A', '4B', '4C', '4D', '4E', '4F'],
    ['5A', '5B', '5C', '5D', '5E', '5F'],
  ];

  const occupied = ['3C', '4B', '4E', '5A', '5F'];

  const passenger = {
    name: language === 'zh' ? '张先生' : 'Mr. Zhang',
    cabin: language === 'zh' ? '经济舱 (Y)' : 'Economy (Y)',
    seat: '28A',
    baggage: '20kg + 5kg',
  };

  const renderDetailStep = () => (
    <div className="space-y-5">
      <div className="p-5 bg-gradient-to-br from-navy-50 to-gold-50/50 rounded-2xl border border-gold-100">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Plane className="w-5 h-5 text-gold-500" />
            <span className="text-xl font-bold text-navy-900 font-display">{trip.flightNo}</span>
          </div>
          <span className={`px-3 py-1 rounded-full text-xs font-medium ${status.color} ${status.bg}`}>
            {status.label}
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-navy-900 font-display">{trip.departureTime}</div>
            <div className="text-sm text-navy-600 font-semibold mt-1">{trip.departureCode}</div>
            <div className="text-xs text-gray-500 mt-1 max-w-24 truncate mx-auto">{trip.departure}</div>
          </div>

          <div className="flex flex-col items-center flex-1">
            <div className="text-xs text-gray-400 mb-2">
              {language === 'zh' ? '2h 15m' : '2h 15m'}
            </div>
            <div className="w-full flex items-center">
              <div className="w-2.5 h-2.5 rounded-full bg-gold-500" />
              <div className="flex-1 h-px bg-gradient-to-r from-gold-400 via-gold-300 to-navy-300 relative">
                <Plane className="w-4 h-4 text-gold-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rotate-90" />
              </div>
              <div className="w-2.5 h-2.5 rounded-full bg-navy-400" />
            </div>
            <div className="text-xs text-navy-500 mt-2">{trip.date}</div>
          </div>

          <div className="text-center flex-1">
            <div className="text-3xl font-bold text-navy-900 font-display">{trip.arrivalTime}</div>
            <div className="text-sm text-navy-600 font-semibold mt-1">{trip.arrivalCode}</div>
            <div className="text-xs text-gray-500 mt-1 max-w-24 truncate mx-auto">{trip.arrival}</div>
          </div>
        </div>

        {trip.gate && (
          <div className="mt-4 pt-4 border-t border-gold-200/50 flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-navy-600">
              <MapPin className="w-4 h-4 text-gold-500" />
              {t.trip.gate}: <span className="font-semibold">{trip.gate}</span>
            </div>
            <div className="flex items-center gap-2 text-navy-600">
              <Clock className="w-4 h-4 text-gold-500" />
              {language === 'zh' ? '登机时间 13:50' : 'Boarding 13:50'}
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-gray-500 text-xs mb-1.5">
            <User className="w-3.5 h-3.5" />
            {m.passenger}
          </div>
          <div className="font-semibold text-navy-900">{passenger.name}</div>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-gray-500 text-xs mb-1.5">
            <Armchair className="w-3.5 h-3.5" />
            {m.cabin}
          </div>
          <div className="font-semibold text-navy-900">{passenger.cabin}</div>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-gray-500 text-xs mb-1.5">
            <Armchair className="w-3.5 h-3.5" />
            {m.seat}
          </div>
          <div className="font-semibold text-navy-900">{passenger.seat}</div>
        </div>
        <div className="p-4 bg-gray-50 rounded-xl">
          <div className="flex items-center gap-2 text-gray-500 text-xs mb-1.5">
            <Luggage className="w-3.5 h-3.5" />
            {m.baggage}
          </div>
          <div className="font-semibold text-navy-900">{passenger.baggage}</div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <button
          onClick={() => setStep('checkin')}
          className="btn-primary py-3 text-sm flex items-center justify-center gap-2"
        >
          <MonitorSmartphone className="w-4 h-4" />
          {m.onlineCheckin}
        </button>
        <button className="py-3 rounded-xl border-2 border-navy-100 text-navy-700 text-sm font-medium hover:bg-navy-50 flex items-center justify-center gap-2">
          <Ticket className="w-4 h-4" />
          {m.boardingPass}
        </button>
      </div>
    </div>
  );

  const renderCheckinStep = () => (
    <div className="space-y-5">
      <div className="text-sm text-gray-600">
        {language === 'zh' ? '请选择座位：' : 'Please select a seat:'}
      </div>

      <div className="p-6 bg-gray-50 rounded-2xl">
        <div className="w-16 h-8 mx-auto mb-6 bg-navy-200 rounded-t-3xl flex items-center justify-center">
          <Plane className="w-4 h-4 text-white rotate-90" />
        </div>

        <div className="space-y-2">
          {seats.map((row, rowIdx) => (
            <div key={rowIdx} className="flex items-center justify-center gap-2">
              <div className="w-6 text-xs text-gray-400 text-right">{row[0][0]}</div>
              {row.map((seat, seatIdx) => {
                const isOccupied = occupied.includes(seat);
                const isSelected = selectedSeat === seat;
                const isAisle = seatIdx === 2;
                return (
                  <>
                    <button
                      key={seat}
                      disabled={isOccupied}
                      onClick={() => setSelectedSeat(seat)}
                      className={`w-9 h-9 rounded-lg text-xs font-medium transition-all ${
                        isOccupied
                          ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                          : isSelected
                          ? 'bg-gold-500 text-white shadow-gold-glow'
                          : 'bg-white border border-gray-200 text-gray-600 hover:border-gold-400 hover:text-gold-600'
                      }`}
                    >
                      {seat.slice(1)}
                    </button>
                    {isAisle && <div className="w-4" />}
                  </>
                );
              })}
            </div>
          ))}
        </div>

        <div className="mt-6 pt-4 border-t border-gray-200 flex items-center justify-center gap-6 text-xs text-gray-500">
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-white border border-gray-200" />
            {language === 'zh' ? '可选' : 'Available'}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-gold-500" />
            {language === 'zh' ? '已选' : 'Selected'}
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-4 h-4 rounded bg-gray-200" />
            {language === 'zh' ? '已占' : 'Occupied'}
          </div>
        </div>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setStep('detail')}
          className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50"
        >
          {t.modals.changeFlight.cancel}
        </button>
        <button
          disabled={!selectedSeat}
          onClick={() => setStep('success')}
          className="flex-1 btn-primary py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {language === 'zh' ? '确认值机' : 'Confirm Check-in'}
        </button>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="text-center py-6 space-y-4">
      <div className="w-16 h-16 mx-auto rounded-full bg-green-100 flex items-center justify-center">
        <CheckCircle2 className="w-8 h-8 text-green-500" />
      </div>
      <div>
        <div className="text-xl font-bold text-navy-900 font-display">
          {language === 'zh' ? '值机成功！' : 'Check-in Successful!'}
        </div>
        <div className="text-gray-500 mt-1 text-sm">
          {language === 'zh' ? `座位 ${selectedSeat} 已确认` : `Seat ${selectedSeat} confirmed`}
        </div>
      </div>
      <div className="p-4 bg-navy-50 rounded-xl mt-4 text-left">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">{t.trip.flight}</span>
          <span className="font-semibold text-navy-900">{trip.flightNo}</span>
        </div>
        <div className="flex items-center justify-between text-sm mt-2">
          <span className="text-gray-500">{m.seat}</span>
          <span className="font-semibold text-gold-600">{selectedSeat}</span>
        </div>
      </div>
      <button onClick={handleClose} className="w-full btn-primary py-3 text-base mt-4">
        {m.close}
      </button>
    </div>
  );

  const titleMap: Record<Step, string> = {
    detail: m.title,
    checkin: m.checkin,
    success: m.checkin,
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={titleMap[step]}
      subtitle={step === 'detail' ? t.trip.upcoming : undefined}
      maxWidth="max-w-md"
    >
      {step === 'detail' && renderDetailStep()}
      {step === 'checkin' && renderCheckinStep()}
      {step === 'success' && renderSuccessStep()}
    </Modal>
  );
};

export default TripDetailModal;
