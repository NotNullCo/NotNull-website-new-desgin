import React, { lazy, Suspense, useState, useEffect, useMemo, useCallback } from 'react';
import { AnimatePresence, LazyMotion, domAnimation, m } from 'framer-motion';
import { ArrowDown2 as ChevronDown, MessageText as MessageCircle } from 'iconsax-reactjs';
import Header from './components/Header';
import LoadingScreen from './components/LoadingScreen';
import Hero, { type IntroStage } from './components/Hero';
import AboutUs from './components/AboutUs';
import Services from './components/Services';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MusnadBackground from './components/MusnadBackground';
import useEntrance from './components/useEntrance';
import ProjectCardSlideshow from './components/ProjectCardSlideshow';
import ProjectCardVideo from './components/ProjectCardVideo';
import Clients from './components/Clients';
import Icon from './components/Icon';
import ErrorBoundary from './components/ErrorBoundary';
import { PROJECTS, PROJECT_CATEGORY_META } from './data/projects';
import { SERVICES } from './data/services';
import { TRANSLATIONS } from './data/translations';
import { FEATURE_FLAGS, buildWhatsAppUrl } from './data/site';
import { Lang, Project, ProjectCategoryKey, Service } from './types';

const INITIAL_PROJECTS_COUNT = 6;

const ProjectDetails = lazy(() => import('./components/ProjectDetails'));
const ServiceDetails = lazy(() => import('./components/ServiceDetails'));
const Team = lazy(() => import('./components/Team'));
const Testimonials = lazy(() => import('./components/Testimonials'));

type ProjectFilter = 'all' | ProjectCategoryKey;

const EASE_PROJECT_PLACE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Computes an "outside-in placement" entrance vector for each project card based on its grid perimeter slot
function getProjectOutsideInMotion(index: number, totalDisplayed: number, isRtl: boolean) {
  const cols = totalDisplayed <= 4 ? (totalDisplayed === 1 ? 1 : 2) : 3;
  const col = index % cols;
  const row = Math.floor(index / cols);

  let fromX = 0;
  let fromY = row === 0 ? -36 : 44;
  let fromRotate = 0;

  if (cols === 3) {
    if (col === 0) {
      fromX = isRtl ? 88 : -88;
      fromY = row === 0 ? -28 : 34;
      fromRotate = isRtl ? 2.2 : -2.2;
    } else if (col === 2) {
      fromX = isRtl ? -88 : 88;
      fromY = row === 0 ? -28 : 34;
      fromRotate = isRtl ? -2.2 : 2.2;
    } else {
      fromX = 0;
      fromY = row === 0 ? -44 : 52;
      fromRotate = 0;
    }
  } else if (cols === 2) {
    fromX = col === 0 ? (isRtl ? 84 : -84) : isRtl ? -84 : 84;
    fromY = row === 0 ? -24 : 32;
    fromRotate = col === 0 ? (isRtl ? 1.8 : -1.8) : isRtl ? -1.8 : 1.8;
  }

  // Outer perimeter cards glide inward first, then the center card locks smoothly between them
  const isCenter = cols === 3 && col === 1;
  const delay = Math.min(row, 2) * 0.14 + (isCenter ? 0.11 : 0.02);

  return {
    initial: { opacity: 0, x: fromX, y: fromY, scale: 1.07, rotate: fromRotate },
    whileInView: {
      opacity: 1,
      x: 0,
      y: 0,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.78,
        delay,
        ease: EASE_PROJECT_PLACE,
      },
    },
    viewport: { once: true, amount: 0.12 as const },
    transition: { duration: 0.24, ease: EASE_PROJECT_PLACE },
  };
}

function getInitialLang(): Lang {
  try {
    const queryLang = new URLSearchParams(window.location.search).get('lang');
    if (queryLang === 'en' || queryLang === 'ar') return queryLang;
    const saved = localStorage.getItem('not-null-lang');
    if (saved === 'en' || saved === 'ar') return saved;
  } catch {
    // Ignore storage/URL access errors
  }
  return 'ar';
}

const App: React.FC = () => {
  const reveal = useEntrance();
  const [lang, setLang] = useState<Lang>(getInitialLang);
  const [introStage, setIntroStage] = useState<IntroStage>('loading');
  const showLoading = introStage !== 'done';
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedService, setSelectedService] = useState<Service | null>(null);
  const [preselectedServiceSlug, setPreselectedServiceSlug] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('all');
  const [visibleCount, setVisibleCount] = useState(INITIAL_PROJECTS_COUNT);

  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  // Sync HTML lang/dir, document title, meta description, and localStorage
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';
    document.title = t.meta.title;

    const metaDesc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    if (metaDesc) {
      metaDesc.content = t.meta.description;
    }

    try {
      localStorage.setItem('not-null-lang', lang);
    } catch {
      // Ignore private browsing storage errors
    }
  }, [lang, isRtl, t.meta.title, t.meta.description]);

  // Sync Project & Service modals with URL hash (#project/<slug>, #service/<slug>)
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#project/')) {
        const slug = hash.slice('#project/'.length);
        const match = PROJECTS.find((p) => p.slug === slug) || null;
        setSelectedProject(match);
        setSelectedService(null);
      } else if (hash.startsWith('#service/')) {
        const slug = hash.slice('#service/'.length);
        const match = SERVICES.find((s) => s.slug === slug) || null;
        setSelectedService(match);
        setSelectedProject(null);
      } else {
        setSelectedProject(null);
        setSelectedService(null);
      }
    };

    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const openProject = useCallback((project: Project) => {
    setSelectedProject(project);
    setSelectedService(null);
    window.history.pushState(null, '', `#project/${project.slug}`);
  }, []);

  const openService = useCallback((service: Service) => {
    setSelectedService(service);
    setSelectedProject(null);
    window.history.pushState(null, '', `#service/${service.slug}`);
  }, []);

  const closeOverlay = useCallback(() => {
    setSelectedProject(null);
    setSelectedService(null);
    if (
      window.location.hash.startsWith('#project/') ||
      window.location.hash.startsWith('#service/')
    ) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleRequestServiceViaForm = useCallback(
    (service: Service) => {
      setPreselectedServiceSlug(service.slug);
      closeOverlay();
      window.setTimeout(() => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    },
    [closeOverlay]
  );

  const categories = useMemo<ProjectFilter[]>(() => {
    const uniqueKeys = Array.from(new Set(PROJECTS.map((p) => p.categoryKey)));
    return ['all', ...uniqueKeys];
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.categoryKey === activeFilter);
  }, [activeFilter]);

  const displayedProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  const hasMore = visibleCount < filteredProjects.length;
  const isModalOpen = Boolean(selectedProject || selectedService);

  const handleMorphStart = useCallback(() => {
    setIntroStage('morphing');
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setIntroStage('done');
  }, []);

  useEffect(() => {
    if (!showLoading) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [showLoading]);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const handleFilterChange = (cat: ProjectFilter) => {
    setActiveFilter(cat);
    setVisibleCount(INITIAL_PROJECTS_COUNT);
  };

  return (
    <ErrorBoundary>
      <LazyMotion features={domAnimation} strict>
        <div className={`min-h-screen relative bg-[#050507] text-white ${isRtl ? 'font-arabic' : 'font-english'}`}>
          {/* Accessible Skip to Main Content */}
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:start-4 focus:z-[200] focus:px-5 focus:py-3 focus:rounded-xl btn-gold focus:font-bold"
          >
            {t.skipToContent}
          </a>

          <MusnadBackground />

          {showLoading && (
            <LoadingScreen
              lang={lang}
              onMorphStart={handleMorphStart}
              onComplete={handleLoadingComplete}
            />
          )}

          <Suspense fallback={null}>
            <AnimatePresence>
              {selectedProject && (
                <ProjectDetails
                  project={selectedProject}
                  onBack={closeOverlay}
                  lang={lang}
                />
              )}
            </AnimatePresence>

            <AnimatePresence>
              {selectedService && (
                <ServiceDetails
                  service={selectedService}
                  onBack={closeOverlay}
                  onRequestViaForm={handleRequestServiceViaForm}
                  lang={lang}
                />
              )}
            </AnimatePresence>
          </Suspense>

          {/* Floating WhatsApp Consultation Button (hidden while loading or full-screen modals are open) */}
          {!showLoading && !isModalOpen && (
            <a
              href={buildWhatsAppUrl(
                isRtl ? 'مرحبًا، أود طلب استشارة مجانية لمشروع برمجي.' : 'Hi, I would like to request a free software consultation.'
              )}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.floating.aria}
              className="btn-gold fixed bottom-5 end-5 z-50 p-3.5 sm:p-4 rounded-full hover:scale-105 flex items-center gap-0 hover:gap-2 group focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
            >
              <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-300 whitespace-nowrap font-bold text-sm px-0 group-hover:px-1.5">
                {t.floating.label}
              </span>
              <MessageCircle size={24} aria-hidden="true" />
            </a>
          )}

          <div className="relative z-10">
            <Header
              lang={lang}
              toggleLanguage={toggleLanguage}
              showTeamSection={FEATURE_FLAGS.showTeamSection}
            />

            <main id="main-content">
              <Hero lang={lang} introStage={introStage} />
              <AboutUs lang={lang} />
              <Services onServiceSelect={openService} lang={lang} />
              <Process lang={lang} />

              {/* Projects Showcase */}
              <section
                id="projects"
                className="scroll-mt-24 py-24 bg-[#050507] border-t border-[#d4af37]/10 overflow-x-clip"
              >
                <div className="container mx-auto px-6">
                  <div className="text-center mb-14">
                    <m.div
                      {...reveal('musnad')}
                      aria-hidden="true"
                      className="text-[#d4af37] font-musnad tracking-[0.45em] mb-4 text-xl opacity-55"
                    >
                      𐩣𐩦𐩱𐩧𐩺𐩲
                    </m.div>
                    <m.h2
                      {...reveal('heading', 0, 0.08)}
                      className={`text-3xl sm:text-4xl md:text-5xl font-bold text-white ${
                        isRtl ? 'font-reem' : 'font-serif-lux'
                      }`}
                    >
                      {t.projects.title.split(' ')[0]}{' '}
                      <span className="gold-metallic">
                        {t.projects.title.split(' ').slice(1).join(' ')}
                      </span>
                    </m.h2>
                    <m.p
                      {...reveal('subtext', 0, 0.16)}
                      className="text-neutral-300 mt-4 max-w-xl mx-auto text-base sm:text-lg leading-relaxed"
                    >
                      {t.projects.desc}
                    </m.p>
                    <m.div
                      {...reveal('lineX', 0, 0.22)}
                      aria-hidden="true"
                      className="h-px w-24 bg-gradient-to-r from-transparent via-[#d4af37]/50 to-transparent mx-auto mt-6"
                    />
                  </div>

                  {/* Category Filters — Cascading Pill Wave */}
                  <div
                    role="group"
                    aria-label={isRtl ? 'تصفية المشاريع حسب التصنيف' : 'Filter projects by category'}
                    className="flex flex-wrap justify-center gap-3 mb-14 max-w-6xl mx-auto"
                  >
                    {categories.map((catKey, catIndex) => {
                      const isActive = activeFilter === catKey;
                      const label =
                        catKey === 'all'
                          ? t.projects.all
                          : isRtl
                          ? PROJECT_CATEGORY_META[catKey].ar
                          : PROJECT_CATEGORY_META[catKey].en;
                      const iconName = catKey === 'all' ? 'grid' : PROJECT_CATEGORY_META[catKey].icon;
                      const count =
                        catKey === 'all'
                          ? PROJECTS.length
                          : PROJECTS.filter((p) => p.categoryKey === catKey).length;

                      return (
                        <m.button
                          key={catKey}
                          type="button"
                          {...reveal('pill', catIndex, 0.06)}
                          whileHover={{ y: -2 }}
                          whileTap={{ scale: 0.96 }}
                          aria-pressed={isActive}
                          onClick={() => handleFilterChange(catKey)}
                          className={`flex items-center gap-2.5 px-5 py-2.5 rounded-full text-xs sm:text-sm transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e] ${
                            isActive
                              ? 'btn-gold'
                              : 'border border-[#d4af37]/45 bg-[#d4af37]/[0.08] text-[#f0d57a] hover:border-[#f6e05e]/85 hover:bg-[#d4af37]/20 hover:text-white'
                          } ${isRtl ? 'font-reem' : 'font-english'}`}
                        >
                          <span className={isActive ? 'text-white' : 'text-[#f6e05e]'}>
                            <Icon name={iconName} size={16} />
                          </span>
                          <span className="font-bold tracking-wide">{label}</span>
                          <span
                            className={`text-[11px] px-1.5 py-0.5 rounded-full font-bold ${
                              isActive ? 'bg-black/20 text-white' : 'bg-[#d4af37]/15 text-[#f6e05e]'
                            }`}
                          >
                            {count}
                          </span>
                        </m.button>
                      );
                    })}
                  </div>

                  {/* Balanced Projects Grid (2x2 for <= 4 projects, 3 columns for 5+) */}
                  <div
                    className={`grid grid-cols-1 gap-8 ${
                      displayedProjects.length <= 4
                        ? 'md:grid-cols-2 max-w-6xl mx-auto'
                        : 'md:grid-cols-2 lg:grid-cols-3'
                    }`}
                  >
                    <AnimatePresence initial={false}>
                      {displayedProjects.map((project, index) => {
                        const title = isRtl ? project.title_ar : project.title_en;
                        const category = isRtl ? project.category_ar : project.category_en;
                        const description = isRtl ? project.description_ar : project.description_en;
                        const platform = isRtl ? project.platform_ar : project.platform_en;
                        const projectImages =
                          !isRtl && project.imageUrls_en?.length
                            ? project.imageUrls_en
                            : project.imageUrls;

                        return (
                          <m.article
                            key={`${activeFilter}-${project.id}`}
                            {...getProjectOutsideInMotion(index, displayedProjects.length, isRtl)}
                            whileHover={{ y: -6 }}
                            exit={{ opacity: 0, scale: 0.96 }}
                            className="group flex flex-col overflow-hidden rounded-2xl border border-[#d4af37]/15 bg-[#0d0d12] hover:border-[#d4af37]/55 transition-[border-color,box-shadow] duration-300 hover:shadow-[0_16px_45px_rgba(212,175,55,0.12)]"
                          >
                            {/* Clean Media Frame (no overlapping text) */}
                            <div
                              onClick={() => openProject(project)}
                              className="relative aspect-[16/10] w-full overflow-hidden bg-[#050507] cursor-pointer border-b border-white/[0.06]"
                            >
                              {project.videoUrl ? (
                                <ProjectCardVideo
                                  src={project.videoUrl}
                                  poster={projectImages[0]}
                                  active={!isModalOpen}
                                  isRtl={isRtl}
                                />
                              ) : projectImages.length > 1 ? (
                                <ProjectCardSlideshow
                                  images={projectImages}
                                  title={title}
                                  isRtl={isRtl}
                                  active={!isModalOpen}
                                />
                              ) : (
                                <img
                                  src={projectImages[0]}
                                  alt={title}
                                  loading="lazy"
                                  decoding="async"
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                />
                              )}
                            </div>

                            {/* High-Contrast Card Body */}
                            <button
                              type="button"
                              onClick={() => openProject(project)}
                              className="flex flex-col flex-1 text-start p-6 sm:p-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#d4af37]"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2 w-full mb-3">
                                <span className="inline-flex items-center gap-2 text-[#d4af37] text-xs font-bold tracking-wider uppercase">
                                  <span aria-hidden="true" className="w-3 h-[1px] bg-[#d4af37]" />
                                  {category}
                                </span>
                                <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-white/[0.05] text-neutral-300 border border-white/10">
                                  {platform}
                                </span>
                              </div>

                              <h3
                                className={`text-2xl font-bold text-white mb-2.5 group-hover:text-[#d4af37] transition-colors leading-snug ${
                                  isRtl ? 'font-reem' : 'font-serif-lux'
                                }`}
                              >
                                {title}
                              </h3>

                              <p className="text-neutral-300 text-sm leading-relaxed line-clamp-2 flex-1">
                                {description}
                              </p>

                              <div className="mt-5 pt-4 border-t border-white/[0.06] w-full flex items-center justify-between text-[#d4af37]">
                                <span className="text-xs font-bold tracking-wider uppercase">
                                  {t.projects.view}
                                </span>
                                <span
                                  aria-hidden="true"
                                  className="font-musnad text-base transition-transform group-hover:scale-110"
                                >
                                  𐩰
                                </span>
                              </div>
                            </button>
                          </m.article>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {hasMore && (
                    <div className="mt-16 text-center">
                      <button
                        type="button"
                        onClick={() => setVisibleCount((prev) => prev + 6)}
                        className="btn-gold-outline group relative px-10 py-4 text-sm overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
                      >
                        <span className="relative z-10 flex items-center gap-3 font-bold tracking-wider uppercase">
                          {t.projects.load_more}
                          <ChevronDown size={18} aria-hidden="true" className="group-hover:translate-y-0.5 transition-transform" />
                        </span>
                      </button>
                    </div>
                  )}
                </div>
              </section>

              {FEATURE_FLAGS.showTeamSection && (
                <Suspense fallback={null}>
                  <Team lang={lang} />
                </Suspense>
              )}

              <Clients lang={lang} />

              {FEATURE_FLAGS.showTestimonialsSection && (
                <Suspense fallback={null}>
                  <Testimonials lang={lang} />
                </Suspense>
              )}

              <FAQ lang={lang} />
              <Contact lang={lang} preselectedServiceSlug={preselectedServiceSlug} />
            </main>

            <Footer lang={lang} />
          </div>
        </div>
      </LazyMotion>
    </ErrorBoundary>
  );
};

export default App;
