import React, { useEffect, useState, useCallback } from 'react';
import { m } from 'framer-motion';
import { ProjectSlideImage } from './ProjectCardSlideshow';
import { useModalBehavior } from './useModalBehavior';
import {
  Apple,
  GooglePlay,
  MessageText,
  ArrowRight,
  ArrowLeft,
  TickCircle as CheckCircle2,
  Global as Globe,
  Mobile as Smartphone,
  ArrowLeft2 as ChevronLeft,
  ArrowRight2 as ChevronRight,
  Gallery,
  VideoPlay,
} from 'iconsax-reactjs';
import { TRANSLATIONS } from '../data/translations';
import { buildWhatsAppUrl } from '../data/site';
import { Lang, Project } from '../types';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
  lang: Lang;
}

const ProjectDetails: React.FC<ProjectDetailsProps> = ({ project, onBack, lang }) => {
  const [{ index: currentImageIndex, step }, setSlide] = useState({ index: 0, step: 1 });
  const [mediaMode, setMediaMode] = useState<'video' | 'gallery'>(
    project.videoUrl ? 'video' : 'gallery'
  );
  const isRtl = lang === 'ar';
  const t = TRANSLATIONS[lang];
  const BackIcon = isRtl ? ArrowRight : ArrowLeft;
  const dialogRef = useModalBehavior(onBack);

  const projectImages =
    !isRtl && project.imageUrls_en?.length ? project.imageUrls_en : project.imageUrls;
  const safeImageIndex = currentImageIndex % projectImages.length;

  const hasBothMedia = Boolean(project.videoUrl) && projectImages.length > 1;
  const showVideo = Boolean(project.videoUrl) && (!hasBothMedia || mediaMode === 'video');
  const hasGallery = !showVideo && projectImages.length > 1;

  const nextImage = useCallback(() => {
    setSlide(({ index }) => ({ index: (index + 1) % projectImages.length, step: 1 }));
  }, [projectImages.length]);

  const prevImage = useCallback(() => {
    setSlide(({ index }) => ({
      index: (index - 1 + projectImages.length) % projectImages.length,
      step: -1,
    }));
  }, [projectImages.length]);

  useEffect(() => {
    setSlide({ index: 0, step: 1 });
    setMediaMode(project.videoUrl ? 'video' : 'gallery');
  }, [project.id, project.videoUrl, lang]);

  useEffect(() => {
    if (!hasGallery) return;
    const handleArrows = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        isRtl ? prevImage() : nextImage();
      } else if (e.key === 'ArrowLeft') {
        isRtl ? nextImage() : prevImage();
      }
    };
    window.addEventListener('keydown', handleArrows);
    return () => window.removeEventListener('keydown', handleArrows);
  }, [hasGallery, isRtl, nextImage, prevImage]);

  const projectTitle = isRtl ? project.title_ar : project.title_en;

  const demoWhatsAppUrl = buildWhatsAppUrl(
    isRtl
      ? `مرحبًا، أود طلب عرض تجريبي (Demo) لمشروع ${project.title_ar}.`
      : `Hi, I'd like to request a live demo of ${project.title_en}.`
  );

  const similarWhatsAppUrl = buildWhatsAppUrl(
    isRtl
      ? `مرحبًا، أرغب في بناء مشروع مشابه لـ ${project.title_ar}.`
      : `Hi, I'm interested in building a project similar to ${project.title_en}.`
  );

  return (
    <m.div
      ref={dialogRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-details-title"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 20 }}
      transition={{ duration: 0.28, ease: 'easeOut' }}
      className="fixed inset-0 z-[160] bg-[#050507] overflow-y-auto outline-none"
      dir={isRtl ? 'rtl' : 'ltr'}
    >
      <div className="sticky top-0 z-20 bg-[#050507]/90 backdrop-blur-xl border-b border-[#d4af37]/20 px-6 py-4">
        <div className="container mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={onBack}
            className="flex items-center gap-2.5 text-[#d4af37] hover:text-white transition-colors group rounded-lg px-2 py-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
          >
            <BackIcon
              size={20}
              aria-hidden="true"
              className={`${isRtl ? 'group-hover:translate-x-1' : 'group-hover:-translate-x-1'} transition-transform`}
            />
            <span className="font-bold text-sm sm:text-base">{t.projects.modal_back}</span>
          </button>
          <span dir="ltr" className="font-serif-lux font-bold gold-metallic text-lg uppercase tracking-[0.18em]">
            Not Null
          </span>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Media Column */}
          <div className="space-y-6">
            {hasBothMedia && (
              <div
                role="tablist"
                aria-label={isRtl ? 'وضع عرض الوسائط' : 'Media view mode'}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#0d0d12] p-1.5 border border-[#d4af37]/20"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaMode === 'video'}
                  onClick={() => setMediaMode('video')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6e05e] ${
                    mediaMode === 'video'
                      ? 'btn-gold'
                      : 'text-[#e8cf78] hover:text-white'
                  }`}
                >
                  <VideoPlay size={16} aria-hidden="true" />
                  <span>{isRtl ? 'فيديو الموشن' : 'Motion Demo'}</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaMode === 'gallery'}
                  onClick={() => setMediaMode('gallery')}
                  className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-bold transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#f6e05e] ${
                    mediaMode === 'gallery'
                      ? 'btn-gold'
                      : 'text-[#e8cf78] hover:text-white'
                  }`}
                >
                  <Gallery size={16} aria-hidden="true" />
                  <span>
                    {isRtl
                      ? `لقطات الشاشة (${projectImages.length})`
                      : `Screenshots (${projectImages.length})`}
                  </span>
                </button>
              </div>
            )}

            <div className="relative group rounded-2xl overflow-hidden border border-[#d4af37]/25 shadow-[0_12px_50px_rgba(0,0,0,0.6)] aspect-video bg-[#0a0a0e]">
              {showVideo ? (
                <video
                  src={project.videoUrl}
                  poster={projectImages[0]}
                  aria-label={isRtl ? `فيديو عرض ${project.title_ar}` : `${project.title_en} demo video`}
                  controls
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-contain"
                />
              ) : (
                <ProjectSlideImage
                  src={projectImages[safeImageIndex]}
                  alt={`${projectTitle} - ${safeImageIndex + 1}`}
                  direction={isRtl ? -step : step}
                  fit="object-contain"
                />
              )}
            </div>

            {hasGallery && (
              <div className="flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label={isRtl ? 'الصورة السابقة' : 'Previous image'}
                  className="rounded-full border border-[#d4af37]/30 p-2.5 text-[#d4af37] hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
                >
                  {isRtl ? <ChevronRight size={18} aria-hidden="true" /> : <ChevronLeft size={18} aria-hidden="true" />}
                </button>

                <div className="flex items-center gap-2">
                  {projectImages.map((url, idx) => (
                    <button
                      key={url}
                      type="button"
                      aria-label={`${isRtl ? 'الصورة' : 'Image'} ${idx + 1}`}
                      aria-current={idx === safeImageIndex ? 'true' : undefined}
                      onClick={() =>
                        setSlide({
                          index: idx,
                          step: idx >= safeImageIndex ? 1 : -1,
                        })
                      }
                      className={`h-2 rounded-full transition-all ${
                        idx === safeImageIndex
                          ? 'w-7 bg-[#d4af37]'
                          : 'w-2 bg-white/25 hover:bg-white/50'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={nextImage}
                  aria-label={isRtl ? 'الصورة التالية' : 'Next image'}
                  className="rounded-full border border-[#d4af37]/30 p-2.5 text-[#d4af37] hover:border-[#d4af37] hover:bg-[#d4af37]/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#d4af37]"
                >
                  {isRtl ? <ChevronLeft size={18} aria-hidden="true" /> : <ChevronRight size={18} aria-hidden="true" />}
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 bg-[#0d0d12] border border-[#d4af37]/15 rounded-2xl">
                <Globe size={22} aria-hidden="true" className="text-[#d4af37] mb-3" />
                <h4 className="text-white font-bold text-sm mb-1">{t.projects.category_label}</h4>
                <p className="text-neutral-300 text-sm">
                  {isRtl ? project.category_ar : project.category_en}
                </p>
              </div>
              <div className="p-5 bg-[#0d0d12] border border-[#d4af37]/15 rounded-2xl">
                <Smartphone size={22} aria-hidden="true" className="text-[#d4af37] mb-3" />
                <h4 className="text-white font-bold text-sm mb-1">{t.projects.platform_label}</h4>
                <p className="text-neutral-300 text-sm">
                  {isRtl ? project.platform_ar : project.platform_en}
                </p>
                <p className="text-neutral-400 text-xs mt-1">
                  {isRtl ? project.availability_ar : project.availability_en}
                </p>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div className="space-y-9">
            <div>
              <span className="inline-block mb-3 px-3 py-1 rounded-full text-xs font-bold bg-[#d4af37]/10 text-[#d4af37] border border-[#d4af37]/25">
                {isRtl ? project.category_ar : project.category_en}
              </span>
              <h1
                id="project-details-title"
                className={`text-3xl sm:text-5xl font-bold mb-4 gold-metallic leading-tight ${
                  isRtl ? 'font-reem' : 'font-serif-lux'
                }`}
              >
                {projectTitle}
              </h1>
              <p className="text-lg sm:text-xl text-neutral-200 leading-relaxed">
                {isRtl ? project.description_ar : project.description_en}
              </p>

              {/* Store Links & Conversion CTAs */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {project.demoRequest && (
                  <a
                    href={demoWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-gold inline-flex items-center gap-2.5 rounded-xl px-6 py-3.5 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
                  >
                    <MessageText size={19} aria-hidden="true" />
                    <span>{t.projects.request_demo}</span>
                  </a>
                )}

                {project.storeLinks &&
                  [
                    ...(project.storeLinks.appStore
                      ? [{ url: project.storeLinks.appStore, label: 'App Store', Icon: Apple }]
                      : []),
                    { url: project.storeLinks.googlePlay, label: 'Google Play', Icon: GooglePlay },
                  ].map(({ url, label, Icon }) => (
                    <a
                      key={label}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="btn-gold inline-flex items-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
                    >
                      <Icon size={20} aria-hidden="true" />
                      <span>{label}</span>
                    </a>
                  ))}

                <a
                  href={similarWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold-outline inline-flex items-center gap-2.5 rounded-xl px-5 py-3.5 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#f6e05e]"
                >
                  <MessageText size={18} aria-hidden="true" />
                  <span>{t.projects.similar_project}</span>
                </a>
              </div>
            </div>

            {project.technologies.length > 0 && (
              <div className="flex flex-wrap gap-2" dir="ltr">
                {project.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0d0d12] text-neutral-300 border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#d4af37] border-s-4 ps-4 border-[#d4af37]">
                {t.projects.about_heading}
              </h2>
              <p className="text-neutral-300 leading-relaxed text-base">
                {isRtl ? project.details_ar : project.details_en}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-xl sm:text-2xl font-bold text-[#d4af37] border-s-4 ps-4 border-[#d4af37]">
                {t.projects.features_heading}
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {(isRtl ? project.features_ar : project.features_en).map((feature, i) => (
                  <li
                    key={i}
                    className="flex items-center gap-3 p-3.5 rounded-xl bg-[#0d0d12] border border-white/[0.06] text-neutral-200 text-sm sm:text-base"
                  >
                    <CheckCircle2 size={20} aria-hidden="true" className="text-[#d4af37] flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </m.div>
  );
};

export default ProjectDetails;
