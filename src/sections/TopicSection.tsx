import { useEffect, useRef, useState } from 'react';
import mock1 from '../img/mock1.png'
import mock2 from '../img/mock2.png'
import mock3 from '../img/mock3.png'

type Topic = {
  title: string;
  description: string;
  image: string;
};

function createSceneImage(
  title: string,
  accent: string,
  secondaryAccent: string,
  detail: string,
) {
  const svg = `
    <svg width="1200" height="900" viewBox="0 0 1200 900" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="1200" height="900" fill="#090E1C"/>
      <rect width="1200" height="900" fill="url(#bg)"/>
      <circle cx="930" cy="210" r="210" fill="${accent}" fill-opacity="0.28"/>
      <circle cx="260" cy="700" r="250" fill="${secondaryAccent}" fill-opacity="0.22"/>
      <rect x="118" y="146" width="964" height="608" rx="40" fill="rgba(10,16,31,0.52)" stroke="rgba(255,255,255,0.12)"/>
      <rect x="182" y="230" width="390" height="20" rx="10" fill="rgba(255,255,255,0.8)"/>
      <rect x="182" y="276" width="250" height="12" rx="6" fill="rgba(191,219,254,0.8)"/>
      <rect x="182" y="508" width="356" height="148" rx="28" fill="rgba(255,255,255,0.08)"/>
      <rect x="624" y="250" width="286" height="286" rx="30" fill="rgba(255,255,255,0.08)"/>
      <path d="M690 594C746 500 834 442 960 402" stroke="${accent}" stroke-width="14" stroke-linecap="round" opacity="0.72"/>
      <path d="M218 594C320 506 406 450 520 408" stroke="${secondaryAccent}" stroke-width="12" stroke-linecap="round" opacity="0.72"/>
   
      <defs>
        <linearGradient id="bg" x1="130" y1="80" x2="1020" y2="840" gradientUnits="userSpaceOnUse">
          <stop stop-color="${accent}"/>
          <stop offset="1" stop-color="${secondaryAccent}"/>
        </linearGradient>
      </defs>
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const topics: Topic[] = [
  {
    title: 'เส้นทางอาชีพ',
    description:
      'เส้นทางของคุณในโลก Tech ทุกการตัดสินใจจะพาคุณไปคนละทางแล้วคุณจะไป ทางไหน?',
    image: mock1,
  },
  {
    title: 'ตัวตนของคุณเมื่อได้ลงมือทำจริง',
    description:
      'เมื่อเจอสถานการณ์ต่างๆ คุณมักจะเลือกและคิดแบบไหน?',
    image: mock2,
  },
  {
    title: 'ลองใช้ชีวิตในแบบที่คุณเลือก',
    description:
      'ทุกสถานการณ์มีหลายทาง แล้วคุณจะเลือกแบบไหน?',
    image: mock3,
  },
];

export function TopicShowcaseSection() {
  const [currentTopicIndex, setCurrentTopicIndex] = useState(0);
  const [isTextVisible, setIsTextVisible] = useState(true);
  const [transitionDirection, setTransitionDirection] = useState<'next' | 'prev'>(
    'next',
  );
  const transitionTimeoutRef = useRef<number>();

  useEffect(() => {
    return () => {
      if (transitionTimeoutRef.current) {
        window.clearTimeout(transitionTimeoutRef.current);
      }
    };
  }, []);

  const currentTopic = topics[currentTopicIndex];

  function changeTopic(nextIndex: number, direction: 'next' | 'prev' = 'next') {
    if (nextIndex === currentTopicIndex) {
      return;
    }

    if (transitionTimeoutRef.current) {
      window.clearTimeout(transitionTimeoutRef.current);
    }

    setTransitionDirection(direction);
    setIsTextVisible(false);
    setCurrentTopicIndex(nextIndex);

    transitionTimeoutRef.current = window.setTimeout(() => {
      setIsTextVisible(true);
    }, 220);
  }

  function showPreviousTopic() {
    const nextIndex =
      currentTopicIndex === 0 ? topics.length - 1 : currentTopicIndex - 1;

    changeTopic(nextIndex, 'prev');
  }

  function showNextTopic() {
    const nextIndex =
      currentTopicIndex === topics.length - 1 ? 0 : currentTopicIndex + 1;

    changeTopic(nextIndex, 'next');
  }

  return (
    <section
      data-section-theme="topic"
      className="relative min-h-[85vh] w-full snap-start overflow-hidden md:min-h-[92vh] lg:min-h-screen"
    >
      <div className="absolute inset-0">
        {topics.map((topic, index) => (
          <img
            key={topic.title}
            src={topic.image}
            alt={topic.title}
            className={`absolute inset-0 h-full w-full object-cover brightness-[0.5] contrast-[1.05] saturate-[0.8] transition-opacity duration-700 ease-out ${index === currentTopicIndex ? 'opacity-100' : 'opacity-0'
              }`}
          />
        ))}
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(8,14,31,0)_0%,_rgba(8,13,28,0.08)_10%,_rgba(8,12,26,0.18)_22%,_rgba(8,12,26,0.3)_36%,_rgba(8,12,26,0.5)_56%,_rgba(8,12,26,0.78)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-[32vh] bg-[linear-gradient(180deg,_rgba(11,24,48,0)_0%,_rgba(11,24,48,0.1)_26%,_rgba(10,18,36,0.22)_58%,_rgba(9,15,30,0)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-[52vh] bg-[linear-gradient(180deg,_rgba(7,11,24,0)_0%,_rgba(7,11,24,0.22)_16%,_rgba(8,12,26,0.58)_52%,_rgba(8,12,26,0.94)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,_rgba(5,8,18,0.9)_0%,_rgba(6,10,22,0.82)_14%,_rgba(7,11,24,0.7)_28%,_rgba(8,12,26,0.48)_44%,_rgba(9,15,30,0.22)_62%,_rgba(10,16,31,0.08)_78%,_rgba(10,16,31,0)_92%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_42%,_rgba(96,165,250,0.16),_transparent_28%),radial-gradient(circle_at_right_30%,_rgba(168,85,247,0.1),_transparent_30%)]" />
      <div className="absolute inset-x-0 top-[-18vh] h-[34vh] bg-[radial-gradient(ellipse_at_top,_rgba(17,24,39,0.78)_0%,_rgba(15,23,42,0.34)_42%,_rgba(15,23,42,0)_78%)]" />

      <div className="relative z-10 flex min-h-[85vh] w-full items-end px-4 pb-10 pt-24 md:min-h-[92vh] md:px-6 md:pb-12 md:pt-28 lg:min-h-screen lg:px-10 lg:pb-14 lg:pt-32">
        <div className="relative grid w-full gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(24rem,32vw)] lg:items-end lg:gap-8">
          <div className="absolute inset-y-[-16vh] left-[-2rem] w-[min(70rem,88vw)] bg-[linear-gradient(90deg,_rgba(6,10,22,0.82)_0%,_rgba(7,11,24,0.74)_22%,_rgba(8,12,26,0.56)_42%,_rgba(10,16,31,0.28)_64%,_rgba(10,16,31,0.08)_80%,_rgba(10,16,31,0)_100%)] md:left-[-3rem]" />
          <div className="absolute inset-y-[-12vh] left-[-3rem] w-[min(54rem,74vw)] bg-[radial-gradient(circle_at_left_center,_rgba(96,165,250,0.18),_transparent_42%)]" />
          <div className="absolute bottom-[10%] right-[-8%] h-[26rem] w-[26rem] rounded-full bg-[radial-gradient(circle,_rgba(96,165,250,0.18)_0%,_rgba(76,29,149,0.12)_38%,_rgba(15,23,42,0)_72%)] blur-2xl md:h-[32rem] md:w-[32rem]" />

          <div className="relative max-w-[44rem] self-end">
            <div
              className={`transition-all duration-300 ease-out ${isTextVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-3 opacity-0'
                }`}
            >
              <span className="inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium uppercase tracking-[0.2em] text-sky-200 backdrop-blur-sm">
                Scene Selector
              </span>
              <h2 className="mt-6 max-w-[14ch] text-4xl font-semibold tracking-tight text-white md:text-5xl lg:text-6xl">
                {currentTopic.title}
              </h2>
              <p className="mt-6 max-w-[36rem] text-base leading-7 text-slate-100/90 md:text-lg md:leading-8">
                {currentTopic.description}
              </p>
            </div>

            <div className="mt-8 flex flex-col items-start gap-6">
              <a
                href="#"
                className="inline-flex items-center justify-center rounded-2xl bg-button-gradient px-8 py-4 text-base font-semibold text-white shadow-glow transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
              >
                Enter This Scenario
              </a>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={showPreviousTopic}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    aria-label="Show previous scenario"
                  >
                    &larr;
                  </button>
                  <button
                    type="button"
                    onClick={showNextTopic}
                    className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-lg text-white backdrop-blur-sm transition-colors duration-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                    aria-label="Show next scenario"
                  >
                    &rarr;
                  </button>
                </div>

                <div className="flex items-center gap-3">
                  {topics.map((topic, index) => {
                    const isActive = index === currentTopicIndex;
                    const isMovingBackward =
                      currentTopicIndex === 0 && index === topics.length - 1;
                    const direction =
                      index < currentTopicIndex && !isMovingBackward
                        ? 'prev'
                        : 'next';

                    return (
                      <button
                        key={topic.title}
                        type="button"
                        onClick={() => changeTopic(index, direction)}
                        aria-label={`Show ${topic.title} scenario`}
                        aria-pressed={isActive}
                        className={`h-3 transition-all duration-300 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${isActive
                          ? 'w-12 rounded-full bg-white'
                          : 'w-3 rounded-full bg-white/35 hover:bg-white/55'
                          }`}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center ">
            <div className="relative w-full max-w-[19rem] [perspective:1600px] sm:max-w-[21rem] md:max-w-[24rem] lg:max-w-[26rem]">
              <div className="absolute left-1/2 top-[68%] h-28 w-[72%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,_rgba(8,12,26,0.82)_0%,_rgba(8,12,26,0.34)_56%,_rgba(8,12,26,0)_100%)] blur-2xl" />
              <div className="relative h-[28rem] sm:h-[31rem] md:h-[36rem] lg:h-[39rem]">
                {topics.map((topic, index) => {
                  const relativeIndex =
                    (index - currentTopicIndex + topics.length) % topics.length;

                  let cardClasses =
                    'pointer-events-none absolute inset-0 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]';
                  let zIndex = 0;
                  let transform =
                    transitionDirection === 'next'
                      ? 'translate3d(3rem, 1.5rem, 0) rotate(-4deg) rotateX(0deg) rotateY(-4deg) scale(0.88)'
                      : 'translate3d(-3rem, 1.5rem, 0) rotate(-18deg) rotateX(0deg) rotateY(10deg) scale(0.88)';

                  if (relativeIndex === 0) {
                    cardClasses += ' opacity-100 blur-0';
                    zIndex = 40;
                    transform =
                      'translate3d(0, 0, 0) rotate(-10deg) rotateX(4deg) rotateY(-10deg) scale(1)';
                  } else if (relativeIndex === 1) {
                    cardClasses += ' opacity-75 blur-[1px]';
                    zIndex = 30;
                    transform =
                      'translate3d(1.35rem, 1.2rem, 0) rotate(-6deg) rotateX(2deg) rotateY(-8deg) scale(0.94)';
                  } else if (relativeIndex === 2) {
                    cardClasses += ' opacity-48 blur-[2px]';
                    zIndex = 20;
                    transform =
                      'translate3d(2.35rem, 2.35rem, 0) rotate(-2deg) rotateX(1deg) rotateY(-6deg) scale(0.88)';
                  } else if (relativeIndex === 3) {
                    cardClasses += ' opacity-24 blur-[3px]';
                    zIndex = 10;
                    transform =
                      'translate3d(3.1rem, 3.1rem, 0) rotate(1deg) rotateX(0deg) rotateY(-4deg) scale(0.82)';
                  } else {
                    cardClasses += ' opacity-0 blur-[4px]';
                  }

                  return (
                    <div
                      key={topic.title}
                      className={cardClasses}
                      style={{
                        transform,
                        transformStyle: 'preserve-3d',
                        zIndex,
                      }}
                    >
                      <div className="absolute inset-x-[-12%] inset-y-[-8%] rounded-[2.75rem] bg-[radial-gradient(circle_at_center,_rgba(96,165,250,0.28)_0%,_rgba(129,140,248,0.12)_32%,_rgba(15,23,42,0)_72%)] blur-2xl" />
                      <div className="absolute inset-0 rounded-[2.5rem] bg-[linear-gradient(145deg,_rgba(255,255,255,0.14)_0%,_rgba(255,255,255,0.04)_22%,_rgba(255,255,255,0)_54%)]" />

                      <article className="relative aspect-[3/4] h-full overflow-hidden rounded-[2.5rem] bg-[linear-gradient(160deg,_rgba(15,23,42,0.78)_0%,_rgba(10,16,31,0.52)_36%,_rgba(8,12,26,0.2)_100%)] shadow-[0_42px_100px_rgba(2,6,23,0.58)] ring-1 ring-white/10 backdrop-blur-sm">
                        <div className="absolute inset-0">
                          <img
                            src={topic.image}
                            alt={topic.title}
                            className="h-full w-full object-cover opacity-90"
                          />
                        </div>
                        <div className="absolute inset-0 bg-[linear-gradient(180deg,_rgba(8,12,26,0.08)_0%,_rgba(8,12,26,0.22)_22%,_rgba(8,12,26,0.62)_68%,_rgba(8,12,26,0.9)_100%)]" />
                        <div className="absolute inset-0 bg-[linear-gradient(125deg,_rgba(255,255,255,0.16)_0%,_rgba(255,255,255,0.03)_18%,_rgba(255,255,255,0)_38%)]" />
                        <div className="relative flex h-full flex-col justify-between p-6 md:p-7">
                          <div className="flex items-start justify-between gap-4">
                            <span className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-[0.24em] text-sky-100 backdrop-blur-sm">
                              Preview World
                            </span>
                            <span className="rounded-full border border-white/10 bg-black/20 px-3 py-1 text-xs font-medium uppercase tracking-[0.18em] text-white/70 backdrop-blur-sm">
                              {relativeIndex === 0 ? 'Active' : 'Queued'}
                            </span>
                          </div>

                          <div className="space-y-4">
                            <div className="flex items-center gap-3">
                              <span className="h-2.5 w-2.5 rounded-full bg-sky-300 shadow-[0_0_18px_rgba(125,211,252,0.9)]" />
                              <span className="text-xs font-medium uppercase tracking-[0.26em] text-slate-200/80">
                                {relativeIndex === 0
                                  ? 'Selected Scenario'
                                  : 'Next In Deck'}
                              </span>
                            </div>
                            <h3 className="max-w-[10ch] text-3xl font-semibold tracking-tight text-white md:text-4xl">
                              {topic.title}
                            </h3>
                            <p className="max-w-[24rem] text-sm leading-6 text-slate-200/82 md:text-base md:leading-7">
                              {relativeIndex === 0
                                ? 'A floating entry artifact for the currently selected simulation topic.'
                                : 'Queued in the scenario deck and ready to rise into focus.'}
                            </p>
                          </div>

                          <div className="flex items-end justify-between gap-4 text-white/78">
                            <div>
                              <p className="text-[0.65rem] uppercase tracking-[0.28em] text-sky-100/70">
                                Deck Position
                              </p>
                              <p className="mt-2 text-lg font-medium text-white">
                                {relativeIndex === 0
                                  ? 'Now Inspecting'
                                  : `Slot 0${relativeIndex + 1}`}
                              </p>
                            </div>
                            <div className="h-14 w-14 rounded-[1.25rem] bg-[linear-gradient(145deg,_rgba(125,211,252,0.26)_0%,_rgba(99,102,241,0.16)_100%)] p-[1px] shadow-[0_12px_30px_rgba(59,130,246,0.28)]">
                              <div className="flex h-full w-full items-center justify-center rounded-[1.2rem] bg-slate-950/70 text-lg font-semibold text-white/90 backdrop-blur-sm">
                                {relativeIndex === 0 ? 'GO' : '0' + (relativeIndex + 1)}
                              </div>
                            </div>
                          </div>
                        </div>
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export const TopicSection = TopicShowcaseSection;
