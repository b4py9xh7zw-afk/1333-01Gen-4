import { Rocket } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import Modal from './Modal';

interface ComingSoonModalProps {
  isOpen: boolean;
  onClose: () => void;
  featureName?: string;
}

const ComingSoonModal = ({ isOpen, onClose, featureName }: ComingSoonModalProps) => {
  const { t, language } = useLanguage();
  const m = t.modals.serviceComing;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={m.title}
      maxWidth="max-w-sm"
    >
      <div className="text-center py-4 space-y-5">
        <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-gold-100 to-gold-200 flex items-center justify-center">
          <Rocket className="w-10 h-10 text-gold-600 animate-float" />
        </div>

        <div>
          {featureName && (
            <div className="text-lg font-bold text-gold-600 mb-2">{featureName}</div>
          )}
          <p className="text-gray-600">{m.message}</p>
        </div>

        <div className="flex justify-center gap-1">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 rounded-full bg-gold-400 animate-pulse"
              style={{ animationDelay: `${i * 0.2}s` }}
            />
          ))}
        </div>

        <button onClick={onClose} className="btn-primary w-full py-3 text-base mt-2">
          {m.ok}
        </button>
      </div>
    </Modal>
  );
};

export default ComingSoonModal;
