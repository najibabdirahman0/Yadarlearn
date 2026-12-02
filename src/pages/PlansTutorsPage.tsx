import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Clock, Globe, Search, Star } from 'lucide-react';
import {
  IGCSE_SUBJECTS,
  LANGUAGES_LIST,
  MEMBERSHIP_PLANS,
  ProgramTrack,
  TUTORS_CATALOG,
  TutorProfile,
} from '../data/yadalearnData';
import { FloatingCloudShape, ScallopedButton } from '../components/ScallopedButton';
import { FramedFooterCard } from '../components/NextStopAndFooter';
import { PageRoute } from '../components/Header';

gsap.registerPlugin(ScrollTrigger);

interface SubpageCommonProps {
  isCurtainReady: boolean;
  onSelectTrack: (trackId: ProgramTrack['id']) => void;
  onNavigatePage: (page: PageRoute) => void;
  onOpenGetStarted: () => void;
  onLogoColorChange?: (color: string) => void;
}

/**
 * Cohesive flat-geometric vector tutor portrait matching the site's visual system.
 */
const TutorAvatarSvg: React.FC<{ tutor: TutorProfile; variant: number }> = ({ tutor, variant }) => (
  <div
    className="w-24 h-24 sm:w-28 sm:h-28 rounded-[1.35rem] shrink-0 overflow-hidden flex items-end justify-center relative border border-black/5"
    style={{ backgroundColor: tutor.avatarBg }}
  >
    <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className="w-full h-full">
      {/* Decorative accent circle */}
      <circle cx={variant % 2 === 0 ? 24 : 96} cy="24" r="14" fill={tutor.accentColor} opacity="0.65" />

      {/* Hair back */}
      {variant % 2 === 0 ? (
        <circle cx="60" cy="40" r="26" fill={tutor.hairColor} />
      ) : (
        <path d="M34 44C34 26 46 16 60 16C74 16 86 26 86 44V58H34V44Z" fill={tutor.hairColor} />
      )}

      {/* Rounded shoulders / shirt */}
      <path d="M22 120C22 92 38 78 60 78C82 78 98 92 98 120H22Z" fill={tutor.shirtColor} />
      <circle cx="60" cy="96" r="6" fill={tutor.accentColor} />

      {/* Circular geometric head */}
      <circle cx="60" cy="48" r="22" fill={tutor.skinTone} />

      {/* Hair top accent */}
      {variant === 0 && (
        <circle cx="76" cy="24" r="11" fill={tutor.hairColor} />
      )}
      {variant === 2 && (
        <path d="M38 42C44 28 76 28 82 42C70 35 50 35 38 42Z" fill={tutor.hairColor} />
      )}

      {/* Expressive dot eyes + warm smile */}
      <circle cx="52" cy="48" r="2.6" fill="#111111" />
      <circle cx="68" cy="48" r="2.6" fill="#111111" />
      <path
        d="M54 57C56 61 64 61 66 57"
        stroke="#111111"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  </div>
);

export const PlansTutorsPage: React.FC<SubpageCommonProps> = ({
  isCurtainReady,
  onSelectTrack,
  onNavigatePage,
  onOpenGetStarted,
  onLogoColorChange,
}) => {
  const footerWrapRef = useRef<HTMLDivElement>(null);
  const [filter, setFilter] = useState<'all' | 'languages' | 'igcse'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    onLogoColorChange?.('#2668fd');
    const ctx = gsap.context(() => {
      if (footerWrapRef.current && onLogoColorChange) {
        ScrollTrigger.create({
          trigger: footerWrapRef.current,
          start: 'top top+=5%',
          end: 'bottom-=5% top',
          onEnter: () => onLogoColorChange('#fdcb40'),
          onLeaveBack: () => onLogoColorChange('#2668fd'),
        });
      }
    });
    return () => ctx.revert();
  }, [onLogoColorChange]);

  const filteredTutors = TUTORS_CATALOG.filter((tutor) => {
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      tutor.name.toLowerCase().includes(q) ||
      tutor.role.toLowerCase().includes(q) ||
      tutor.subjects.some((s) => s.toLowerCase().includes(q)) ||
      tutor.languages.some((l) => l.toLowerCase().includes(q));
    if (!matchesSearch) return false;
    if (filter === 'languages') {
      return tutor.subjects.some((s) => LANGUAGES_LIST.includes(s));
    }
    if (filter === 'igcse') {
      return tutor.subjects.some((s) => IGCSE_SUBJECTS.includes(s));
    }
    return true;
  });

  return (
    <main className="bg-[#f3efe0] w-full overflow-hidden">
      {/* Structured Website Directory Header */}
      <div className="grid-full pt-28 lg:pt-24 pb-16 lg:pb-24 relative overflow-hidden">
        <FloatingCloudShape
          variant={1}
          scale={0.85}
          weight={0.85}
          initScale
          className="absolute top-[5rem] right-[1.5rem] lg:top-[2rem] lg:right-[10rem] z-10 pointer-events-none"
        />
        <FloatingCloudShape
          variant={2}
          scale={0.9}
          weight={0.5}
          initScale
          className="hidden lg:block absolute top-[26rem] left-[-2rem] z-10 pointer-events-none"
        />

        <div className="col-start-1 col-span-12 relative z-20">
          <span className="tag mb-4">YadaLearn Web Platform</span>
          <h1 className="title-1 text-[#2668fd] tracking-tight leading-none">
            Tutors &amp; Plans
          </h1>
        </div>

        <p className="text-body col-start-1 col-span-12 mt-6 mb-10 lg:col-start-2 lg:col-span-6 relative z-30 text-black/85">
          Explore certified language educators and IGCSE subject specialists across eleven world
          languages and ten academic tracks, then select a monthly or annual web plan built for
          live video study and instant family progress visibility.
        </p>

        {/* Filter Controls + Live Subject Search */}
        <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-10 flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between mb-10 relative z-30">
          <div className="inline-flex rounded-full bg-white p-1.5 gap-1 self-start shadow-xs">
            {(
              [
                { id: 'all', label: 'All Educators' },
                { id: 'languages', label: '11 Languages' },
                { id: 'igcse', label: '10 IGCSE Subjects' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-5 py-2.5 rounded-full text-sm font-bold cursor-pointer whitespace-nowrap transition-colors ${
                  filter === tab.id
                    ? 'bg-[#2668fd] text-white'
                    : 'text-[#111111]/75 hover:text-[#111111]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative flex-1 max-w-sm">
            <Search className="w-4 h-4 text-black/50 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Spanish, Physics, Maria..."
              className="w-full bg-white rounded-full pl-11 pr-4 py-3 text-sm text-black focus:outline-2 focus:outline-[#2668fd]"
            />
          </div>
        </div>

        {/* Restructured Clean Web Directory Cards */}
        <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-10 grid gap-6 md:grid-cols-2 relative z-20">
          {filteredTutors.map((tutor, idx) => (
            <article
              key={tutor.id}
              className="bg-white corners-big p-6 sm:p-8 flex flex-col justify-between gap-6 shadow-sm border border-black/5 hover:border-[#2668fd] transition-colors"
            >
              <div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 mb-6">
                  <TutorAvatarSvg tutor={tutor} variant={idx} />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-bold uppercase tracking-wider text-[#fd4401]">
                        {tutor.role}
                      </span>
                      <span className="inline-flex items-center gap-1 bg-[#fff2b7] px-2.5 py-1 rounded-md text-xs font-bold text-black">
                        <Star className="w-3.5 h-3.5 fill-[#fdcb40] text-[#fd4401]" />
                        {tutor.rating.toFixed(1)}
                      </span>
                    </div>
                    <h2 className="title-4 text-black truncate">{tutor.name}</h2>
                    <div className="flex flex-wrap items-center gap-4 mt-2 text-xs font-semibold text-black/65">
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#2668fd]" />
                        {tutor.sessionsCompleted} classes taught
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Globe className="w-3.5 h-3.5 text-[#00b351]" />
                        {tutor.experienceYears} years experience
                      </span>
                    </div>
                  </div>
                </div>

                <p className="text-body-small text-black/80 mb-5">{tutor.bio}</p>

                <div className="flex flex-wrap gap-2">
                  {tutor.subjects.map((subject) => (
                    <span
                      key={subject}
                      className="px-3 py-1 rounded-lg bg-[#f3efe0] text-xs font-bold text-black"
                    >
                      {subject}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-black/10 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-black/50 block">
                    Live Rate
                  </span>
                  <span className="text-lg font-extrabold text-[#2668fd]">{tutor.rateRange}</span>
                </div>
                <ScallopedButton
                  variant="cta-blue"
                  ready={isCurtainReady}
                  scrollReveal={false}
                  onClick={onOpenGetStarted}
                >
                  Get started
                </ScallopedButton>
              </div>
            </article>
          ))}

          {filteredTutors.length === 0 && (
            <div className="md:col-span-2 bg-white corners-big p-10 text-center">
              <h2 className="title-4 text-black mb-2">No matching educators found</h2>
              <p className="text-body text-black/75 mb-6">
                Try clearing your search filter to view all eleven languages and ten IGCSE tracks.
              </p>
              <ScallopedButton
                variant="cta-yellow"
                scrollReveal={false}
                onClick={() => {
                  setFilter('all');
                  setSearchQuery('');
                }}
              >
                Show All Educators
              </ScallopedButton>
            </div>
          )}
        </div>

        {/* Restructured Website Membership Plans Section */}
        <div className="col-start-1 col-span-12 lg:col-start-2 lg:col-span-10 mt-16 lg:mt-24 relative z-20">
          <div className="mb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="tag mb-3">YadaLearn Web Memberships</span>
              <h2 className="title-2 text-[#fd4401]">Transparent Plans</h2>
            </div>
            <p className="text-body text-black/80 max-w-md">
              Compare monthly flexibility or annual savings to unlock verified tutor matching,
              spoken Aoede practice, and parent QR linking.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {MEMBERSHIP_PLANS.map((plan, idx) => (
              <div
                key={plan.name}
                className={`corners-big p-8 lg:p-10 flex flex-col justify-between border-2 ${
                  idx === 1
                    ? 'bg-[#2668fd] text-white border-[#2668fd]'
                    : 'bg-white text-black border-black/5'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className={`title-4 ${idx === 1 ? 'text-white' : 'text-black'}`}>
                      {plan.name}
                    </h3>
                    <span
                      className={`tag-inverse ${
                        idx === 1 ? 'bg-[#fdcb40] text-black' : 'bg-[#fff2b7] text-[#fd4401]'
                      }`}
                    >
                      {plan.badge}
                    </span>
                  </div>
                  <div
                    className={`text-4xl font-extrabold tabular-nums mb-1 ${
                      idx === 1 ? 'text-[#fdcb40]' : 'text-[#2668fd]'
                    }`}
                  >
                    {plan.price}
                  </div>
                  <p className={`text-small mb-6 ${idx === 1 ? 'text-white/80' : 'text-black/65'}`}>
                    {plan.period}
                  </p>
                  <ul className="space-y-3.5 mb-8">
                    {plan.features.map((feat) => (
                      <li
                        key={feat}
                        className={`flex items-start gap-2.5 text-body-small ${
                          idx === 1 ? 'text-white/95' : 'text-black/85'
                        }`}
                      >
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            idx === 1 ? 'text-[#a7eb98]' : 'text-[#00b351]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <ScallopedButton
                    variant={idx === 1 ? 'cta-yellow' : 'cta-blue'}
                    ready={isCurtainReady}
                    scrollReveal={false}
                    onClick={onOpenGetStarted}
                  >
                    Get started
                  </ScallopedButton>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Exact Reference Blue Footer Cloud Bridge */}
      <div ref={footerWrapRef} className="bg-[#2668fd] w-full relative z-20 pt-10">
        <div className="h-[14rem] lg:h-[26rem] relative overflow-hidden">
          <FloatingCloudShape
            variant={2}
            scale={1.08}
            weight={1.08}
            initScale
            className="absolute top-6 -left-[1rem]"
          />
          <FloatingCloudShape
            variant={2}
            scale={0.8}
            weight={0.8}
            initScale
            className="absolute top-28 lg:top-44 left-[20rem]"
          />
          <FloatingCloudShape
            variant={2}
            scale={0.8}
            weight={0.8}
            initScale
            className="max-lg:hidden absolute top-40 right-20"
          />
        </div>
        <FramedFooterCard
          peekTrackId="igcse"
          onSelectTrack={onSelectTrack}
          onNavigatePage={onNavigatePage}
          onOpenGetStarted={onOpenGetStarted}
        />
      </div>
    </main>
  );
};
