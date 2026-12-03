import React, { useState, useEffect } from 'react';
import { X, Check } from 'lucide-react';
import { MEMBERSHIP_PLANS } from '../data/yadalearnData';
import { ModalKind } from './Header';
import { ScallopedButton } from './ScallopedButton';

interface InteractiveModalsProps {
  activeModal: ModalKind;
  onClose: () => void;
  onSwitchModal: (modal: ModalKind) => void;
}

export const InteractiveModals: React.FC<InteractiveModalsProps> = ({
  activeModal,
  onClose,
}) => {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null);

  useEffect(() => {
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (activeModal) {
      document.addEventListener('keydown', onEsc);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onEsc);
      document.body.style.overflow = '';
    };
  }, [activeModal, onClose]);

  if (!activeModal || activeModal !== 'plans') return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="YadaLearn Membership Plans"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 backdrop-blur-xs p-4 lg:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#f3efe0] corners-big p-6 lg:p-12 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="btn-round bg-white text-[#111111] shadow-sm absolute top-5 right-5 lg:top-8 lg:right-8 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-[#2668fd] block mb-2">
            YadaLearn Memberships
          </span>
          <h2 className="title-2 text-[#fd4401] mb-6">Simple Learning Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {MEMBERSHIP_PLANS.map((plan) => {
              const chosen = selectedPlan === plan.name;
              return (
                <div
                  key={plan.name}
                  className={`bg-white rounded-2xl p-7 flex flex-col justify-between border-2 transition-colors ${
                    chosen ? 'border-[#2668fd]' : 'border-transparent'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="title-4 text-[#111111]">{plan.name}</h3>
                      <span className="text-xs font-bold uppercase tracking-wider text-[#fd4401]">
                        {plan.badge}
                      </span>
                    </div>
                    <p className="text-3xl font-extrabold text-[#111111] tabular-nums mb-1">
                      {plan.price}
                    </p>
                    <p className="text-small text-[#111111]/60 mb-5">{plan.period}</p>
                    <ul className="space-y-2.5 mb-6">
                      {plan.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2 text-small text-[#111111]/85">
                          <Check className="w-4 h-4 text-[#00b351] shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <ScallopedButton
                    variant={chosen ? 'green-dark' : 'blue'}
                    scrollReveal={false}
                    onClick={() => setSelectedPlan(plan.name)}
                  >
                    {chosen ? 'Plan Selected' : `Choose ${plan.name}`}
                  </ScallopedButton>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
