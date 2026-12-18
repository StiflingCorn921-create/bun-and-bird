import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { combos, allMenuItems, menuItemsMap } from '../data';
import { MenuCard } from '../components/MenuCard';
import { SectionHeading } from '../components/SectionHeading';
import { Badge } from '../components/Badge';
import { FoodImage } from '../components/FoodImage';

function FeatureIcon({ type }) {
  if (type === 'beef') {
    return (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.879 16.121A3 3 0 1012.015 11L11 14H9c0 .768.293 1.536.879 2.121z" />
      </svg>
    );
  }
  if (type === 'chicken') {
    return (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
      </svg>
    );
  }
  if (type === 'speed') {
    return (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function Home() {
  const heroSlides = (siteContent.brand.heroSlideIds || [])
    .map((id) => menuItemsMap.get(id))
    .filter(Boolean);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (heroSlides.length <= 1) return;
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [heroSlides.length]);

  const activeSlide = heroSlides[slideIndex] || allMenuItems[0];
  const currency = siteContent.common.currencySymbol;

  const bestSellers = allMenuItems
    .filter((item) => Array.isArray(item.tags) && item.tags.includes('best seller'))
    .slice(0, 4);

  const featuredCombos = combos.slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10">
        <div className="bg-charcoal text-cream rounded-3xl p-8 sm:p-12 lg:p-16 shadow-2xl border border-charcoal overflow-hidden relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-block">
                <Badge variant="mustard">{siteContent.home.heroBadge}</Badge>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-cream tracking-tight leading-tight">
                {siteContent.home.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-cream/85 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                {siteContent.home.heroSubtitle}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
                <Link
                  to="/menu"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl font-bold text-base sm:text-lg bg-ketchup text-white hover:bg-ketchup-hover shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal focus-visible:ring-gold-soft"
                >
                  <span>{siteContent.home.ctaOrder}</span>
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center gap-4">
              {activeSlide && (
                <Link
                  to={`/menu/${activeSlide.id}`}
                  className="group relative w-full max-w-sm aspect-square rounded-2xl bg-cream/10 border-2 border-mustard/60 overflow-hidden shadow-2xl block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-soft"
                >
                  <FoodImage
                    key={activeSlide.id}
                    src={activeSlide.image}
                    alt={activeSlide.name}
                    className="w-full h-full object-cover"
                    containerClassName="w-full h-full"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-transparent p-5 flex items-end justify-between gap-3">
                    <div>
                      <span className="font-display text-cream font-bold text-lg sm:text-xl block leading-tight">
                        {activeSlide.name}
                      </span>
                      <span className="text-cream/80 text-xs line-clamp-1 mt-1">
                        {activeSlide.description}
                      </span>
                    </div>
                    <span className="bg-mustard-hover text-white font-bold text-sm px-3 py-1.5 rounded-lg shrink-0">
                      {currency}
                      {activeSlide.price}
                    </span>
                  </div>
                </Link>
              )}

              {heroSlides.length > 1 && (
                <div className="flex items-center gap-2">
                  {heroSlides.map((slide, idx) => (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setSlideIndex(idx)}
                      aria-label={`${siteContent.home.heroSlideAria} ${idx + 1}`}
                      className={`h-2.5 rounded-full transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-soft ${
                        idx === slideIndex
                          ? 'w-8 bg-gold-soft'
                          : 'w-2.5 bg-cream/35 hover:bg-cream/60'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <SectionHeading
            badge={siteContent.home.featuredBadge}
            title={siteContent.home.featuredTitle}
            subtitle={siteContent.home.featuredSubtitle}
          />
          <Link
            to="/menu"
            className="inline-flex items-center gap-2 font-bold text-ketchup hover:text-ketchup-hover text-base transition-colors duration-200 cursor-pointer self-start md:self-auto"
          >
            <span>{siteContent.home.viewAllDeals}</span>
            <svg
              className="w-5 h-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2.2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestSellers.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </section>

      <section className="bg-charcoal py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            centered
            inverted
            badge={siteContent.home.dealsBadge}
            title={siteContent.home.dealsTitle}
            subtitle={siteContent.home.dealsSubtitle}
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 max-w-4xl mx-auto gap-6">
            {featuredCombos.map((combo) => (
              <MenuCard key={combo.id} item={combo} />
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          centered
          badge={siteContent.home.whyUsBadge}
          title={siteContent.home.whyUsTitle}
          subtitle={siteContent.home.whyUsSubtitle}
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {siteContent.home.features.map((feature) => (
            <div
              key={feature.title}
              className="bg-cream-light border border-charcoal/10 rounded-2xl p-6 text-center space-y-4 shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <div className="w-12 h-12 mx-auto rounded-xl bg-cream border border-ketchup/20 text-ketchup flex items-center justify-center">
                <FeatureIcon type={feature.icon} />
              </div>
              <h3 className="text-lg font-bold text-charcoal">{feature.title}</h3>
              <p className="text-sm text-charcoal-muted leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
