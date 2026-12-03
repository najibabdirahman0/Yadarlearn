import React from 'react';
import { ProgramTrack } from '../data/yadalearnData';
import { BrandMark } from './BrandMark';
import { RoundIconButton, ScallopedButton } from './ScallopedButton';
import { PageRoute } from './PageTransition';
import { ModalKind } from './Header';

interface SiteFooterCardProps {
  bgColor: string;
  onNavigate: (page: PageRoute) => void;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onOpenModal: (modal: ModalKind) => void;
}

/**
 * Framed white footer card for YadaLearn subpages.
 */
export const SiteFooterCard: React.FC<SiteFooterCardProps> = ({
  bgColor,
  onNavigate,
  onSelectTrack,
  onOpenModal,
}) => {
  return (
    <footer
      style={{ backgroundColor: bgColor }}
      className="w-full min-h-[38rem] h-[48rem] max-h-[calc(100vh-5rem)] p-5 lg:p-[3.125rem] relative z-20 transition-colors duration-500"
    >
      <div className="z-10 relative bg-white h-full pt-[2.1875rem] max-lg:pb-5 lg:pt-[3.125rem] corners-small flex flex-col justify-between overflow-hidden">
        <div className="flex flex-col lg:flex-row justify-between px-5 lg:px-[3.125rem] gap-8">
          <div className="flex gap-10 lg:gap-20">
            <ul className="flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTrack('languages')}
                  className="text-body link-hover text-black"
                >
                  Languages
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTrack('igcse')}
                  className="text-body link-hover text-black"
                >
                  IGCSE Subjects
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onSelectTrack('aoede')}
                  className="text-body link-hover text-black"
                >
                  Aoede AI Bestie
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('global-hubs')}
                  className="text-body link-hover text-black"
                >
                  Global Hubs
                </button>
              </li>
            </ul>

            <ul className="flex flex-col gap-2">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('our-story')}
                  className="text-body link-hover text-black"
                >
                  Our Story
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('careers')}
                  className="text-body link-hover text-black"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('faq')}
                  className="text-body link-hover text-black"
                >
                  FAQ
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="text-body link-hover text-black"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          <ul className="flex items-center lg:items-start justify-start lg:justify-end gap-1.5">
            <li>
              <RoundIconButton
                aria-label="Contact YadaLearn"
                onClick={() => onNavigate('contact')}
                className="!bg-[#ffcccd]"
              >
                <svg className="w-[1.4375rem] h-auto" width="24" height="20" viewBox="0 0 24 20" fill="none">
                  <path
                    d="M0.399902 3.04002C0.399902 2.42471 0.64433 1.83461 1.07941 1.39953C1.5145 0.964444 2.1046 0.720016 2.7199 0.720016H21.2799C21.8952 0.720016 22.4853 0.964444 22.9204 1.39953C23.3555 1.83461 23.5999 2.42471 23.5999 3.04002V16.96C23.5999 17.5753 23.3555 18.1654 22.9204 18.6005C22.4853 19.0356 21.8952 19.28 21.2799 19.28H2.7199C2.1046 19.28 1.5145 19.0356 1.07941 18.6005C0.64433 18.1654 0.399902 17.5753 0.399902 16.96V3.04002ZM4.48194 3.04002L11.9999 9.61838L19.5179 3.04002H4.48194ZM21.2799 4.58166L12.7643 12.0335C12.5528 12.2188 12.2811 12.321 11.9999 12.321C11.7187 12.321 11.447 12.2188 11.2355 12.0335L2.7199 4.58166V16.96H21.2799V4.58166Z"
                    fill="#2668FD"
                  />
                </svg>
              </RoundIconButton>
            </li>
            <li>
              <ScallopedButton
                variant="cta-blue"
                scrollReveal={false}
                className="max-lg:mr-1 lg:ml-2"
                onClick={() => onNavigate('get-started')}
              >
                Get started
              </ScallopedButton>
            </li>
          </ul>
        </div>

        <div className="grid grid-cols-12 px-5 lg:px-[3.125rem] pb-0 lg:pb-[2.5rem] items-end gap-5">
          <div className="col-span-12 lg:col-span-9 flex items-end gap-4">
            <BrandMark size="footer" />
          </div>

          <div className="col-span-12 lg:col-span-3 flex flex-col items-start lg:items-end justify-end gap-1.5">
            <button
              type="button"
              onClick={() => onNavigate('get-started')}
              className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
            >
              Student &amp; Teacher Login
            </button>
            <button
              type="button"
              onClick={() => onNavigate('faq')}
              className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
            >
              Parent QR Access Guide
            </button>
            <button
              type="button"
              onClick={() => onOpenModal('plans')}
              className="text-small text-black underline cursor-pointer hover:text-[#2668fd]"
            >
              Membership &amp; Pricing
            </button>
            <span className="text-small text-black opacity-60 mt-1">2026 © YadaLearn</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
