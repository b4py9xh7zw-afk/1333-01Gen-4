import { useState } from 'react';
import { Plane, Calendar, ArrowRight, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Modal from './Modal';
import { mockTripInfo } from '../data/mockData';

interface ChangeFlightModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type Step = 'select' | 'confirm' | 'success';

const ChangeFlightModal = ({ isOpen, onClose }: ChangeFlightModalProps) => {
  const { t, language } = useLanguage();
  const m = t.modals.changeFlight;
  const [step, setStep] = useState<Step>('select');
  const [selectedDate, setSelectedDate] = useState('');

  const trip = mockTripInfo;

  const availableDates = [
    { date: '2026-06-23', flights: [{ no: 'SL8801', time: '08:30', price: 0 }, { no: 'SL8802', time: '14:30', price: 200 }] },
    { date: '2026-06-24', flights: [{ no: 'SL8811', time: '10:00', price: 500 }, { no: 'SL8815', time: '18:45', price: 0 }] },
  ];

  const [selectedFlight, setSelectedFlight] = useState<{ date: string; no: string; time: string; price: number } | null>(null);

  const handleSearch = () => {
    if (!selectedDate) return;
    const dateData = availableDates.find((d) => d.date === selectedDate);
    if (dateData && dateData.flights.length > 0) {
      setSelectedFlight({ ...dateData.flights[0], date: selectedDate });
    }
  };

  const handleConfirm = () => {
    setStep('confirm');
  };

  const handleSubmit = () => {
    setStep('success');
  };

  const handleClose = () => {
    setStep('select');
    setSelectedDate('');
    setSelectedFlight(null);
    onClose();
  };

  const formatDate = (dateStr: string) => {
    if (language === 'zh') {
      const d = new Date(dateStr);
      return `${d.getMonth() + 1}月${d.getDate()}日`;
    }
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const renderSelectStep = () => (
    <div className="space-y-6">
      <div className="p-4 bg-navy-50 rounded-xl">
        <div className="text-xs text-gray-500 mb-2">{m.currentFlight}</div>
        <div className="flex items-center gap-4">
          <div className="text-lg font-bold text-navy-900">{trip.flightNo}</div>
          <Plane className="w-5 h-5 text-gold-500" />
          <div className="flex items-center gap-3 text-sm">
            <span className="font-medium">{trip.departureCode}</span>
            <div className="w-8 h-px bg-gray-300" />
            <span className="font-medium">{trip.arrivalCode}</span>
          </div>
          <div className="ml-auto text-sm text-gray-500">{formatDate(trip.date)}</div>
        </div>
        <div className="mt-2 text-sm text-gray-600">
          {trip.departureTime} <ArrowRight className="w-4 h-4 inline mx-1" /> {trip.arrivalTime}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          <Calendar className="w-4 h-4 inline mr-1" />
          {m.selectNewDate}
        </label>
        <div className="grid grid-cols-3 gap-3">
          {availableDates.map((d) => (
            <button
            key={d.date}
              onClick={() => setSelectedDate(d.date)}
              className={`p-3 rounded-xl border-2 text-sm transition-all ${
                selectedDate === d.date
                  ? 'border-gold-500 bg-gold-50 text-gold-700'
                  : 'border-gray-200 hover:border-gold-300'
              }`}
            >
              <div className="font-medium">{formatDate(d.date)}</div>
              <div className="text-xs mt-1 text-gray-500">{d.flights.length} {language === 'zh' ? '个航班' : 'flights'}</div>
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleSearch}
        disabled={!selectedDate}
        className={`w-full btn-primary py-3 text-base disabled:opacity-50 disabled:cursor-not-allowed`}
      >
        {m.searchFlights}
      </button>
    </div>
  );

  const renderConfirmStep = () => (
    <div className="space-y-6">
      <div className="p-4 border border-gold-200 bg-gold-50/50 rounded-xl">
        <div className="flex items-center gap-3 mb-3">
          <div className="text-lg font-bold text-navy-900">{selectedFlight?.no}</div>
          <div className="ml-auto text-sm text-gray-500">{selectedFlight && formatDate(selectedFlight.date)}</div>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <div className="font-medium">{trip.departureCode}</div>
          <ArrowRight className="w-4 h-4 text-gray-400" />
          <div className="font-medium">{trip.arrivalCode}</div>
          <div className="ml-auto text-gray-600">{selectedFlight?.time}</div>
        </div>
        {selectedFlight && selectedFlight.price > 0 && (
          <div className="mt-3 pt-3 border-t border-gold-200 flex items-center justify-between">
            <span className="text-sm text-gray-600">{language === 'zh' ? '改签手续费' : 'Change Fee'}</span>
            <span className="font-bold text-gold-600">¥{selectedFlight.price}</span>
          </div>
        )}
      </div>

      <div className="flex items-start gap-2 p-3 bg-orange-50 rounded-lg text-orange-600 text-xs">
        <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
        <span>{m.note}</span>
      </div>

      <div className="flex gap-3">
        <button
          onClick={() => setStep('select')}
          className="flex-1 py-3 rounded-xl border-2 border-gray-200 text-gray-600 font-medium hover:bg-gray-50"
        >
          {m.cancel}
        </button>
        <button onClick={handleSubmit} className="flex-1 btn-primary py-3 text-base">
          {m.confirm}
        </button>
      </div>
    </div>
  );

  const renderSuccessStep = () => (
    <div className="text-center py-8 space-y-4">
      <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center">
        <CheckCircle2 className="w-10 h-10 text-green-500" />
      </div>
      <div>
        <div className="text-2xl font-bold text-navy-900 font-display">
          {language === 'zh' ? '改签成功！' : 'Flight Changed!'}
        </div>
        <div className="text-gray-500 mt-2">
          {language === 'zh' ? '新航班信息已发送至您的手机' : 'New flight info sent to your phone'}
        </div>
      </div>
      <div className="p-4 bg-navy-50 rounded-xl mt-6 text-left">
        <div className="flex items-center gap-3">
          <div className="text-lg font-bold text-navy-900">{selectedFlight?.no}</div>
          <div className="ml-auto text-sm text-gray-500">{selectedFlight && formatDate(selectedFlight.date)}</div>
        </div>
        <div className="flex items-center gap-3 text-sm text-gray-600 mt-2">
          <span className="font-medium">{trip.departureCode}</span>
          <ArrowRight className="w-4 h-4 text-gray-400" />
          <span className="font-medium">{trip.arrivalCode}</span>
          <span className="ml-auto">{selectedFlight?.time}</span>
        </div>
      </div>
      <button onClick={handleClose} className="w-full btn-primary py-3 text-base mt-6">
        {m.close ?? (language === 'zh' ? '完成' : 'Done')}
      </button>
    </div>
  );

  const titleMap: Record<Step, string> = {
    select: m.title,
    confirm: m.confirm,
    success: m.title,
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={titleMap[step]}
      subtitle={step === 'select' ? m.subtitle : undefined}
      maxWidth="max-w-md"
    >
      {step === 'select' && renderSelectStep()}
      {step === 'confirm' && renderConfirmStep()}
      {step === 'success' && renderSuccessStep()}
    </Modal>
  );
};

export default ChangeFlightModal;
