import { Link } from 'react-router-dom';
import { siteContent } from '../data/siteContent';
import { branches } from '../data';
import { SectionHeading } from '../components/SectionHeading';
import { Badge } from '../components/Badge';

export default function Branches() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10 w-full">
      <SectionHeading
        badge={siteContent.branches.eyebrow}
        title={siteContent.branches.title}
        subtitle={siteContent.branches.subtitle}
      />

      <div className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 scroll-smooth">
        {branches.map((branch, index) => (
          <article
            key={branch.id}
            className="w-[300px] sm:w-[360px] shrink-0 snap-start bg-cream-light border border-charcoal/15 rounded-2xl p-6 flex flex-col justify-between shadow-md hover:border-ketchup/40 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold uppercase tracking-widest text-mustard-hover">
                  {siteContent.branches.locationPrefix}
                  {index + 1}
                </span>
                <Badge variant="success">{siteContent.branches.openBadge}</Badge>
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-charcoal leading-tight">
                {branch.name}
              </h3>

              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-ketchup shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal block">
                      {siteContent.branches.addressLabel}
                    </span>
                    <p className="text-sm text-charcoal-muted leading-relaxed">
                      {branch.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-ketchup shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal block">
                      {siteContent.branches.hoursLabel}
                    </span>
                    <p className="text-sm text-charcoal-muted">
                      {branch.hours}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <svg className="w-4 h-4 text-ketchup shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-charcoal block">
                      {siteContent.branches.phoneLabel}
                    </span>
                    <p className="text-sm font-semibold text-charcoal">
                      {branch.phone}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-charcoal/10">
              <Link
                to="/menu"
                className="inline-flex items-center justify-center w-full px-5 py-3 rounded-xl font-bold bg-ketchup hover:bg-ketchup-hover text-white transition-colors duration-200 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-ketchup"
              >
                {siteContent.branches.orderFromBranchBtn}
              </Link>
            </div>
          </article>
        ))}
      </div>

      <p className="text-xs font-semibold text-charcoal-muted text-center">
        {siteContent.branches.carouselHint}
      </p>
    </div>
  );
}
