import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { Badge } from '../common/Badge';
import { Button } from '../common/Button';

interface PricingSectionProps {
  onOpenStudio: () => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onOpenStudio }) => {
  const [isAnnual, setIsAnnual] = useState(true);

  const TIERS = [
    {
      id: 'free',
      name: 'Free',
      subtitle: 'For experimenting with AI video creation.',
      priceMonthly: '$0',
      priceAnnual: '$0',
      period: 'forever',
      badge: null,
      isPopular: false,
      ctaText: 'Start Free',
      ctaVariant: 'outline' as const,
      features: [
        '5 AI video exports / month',
        '720p HD rendering resolution',
        'Auto subtitles (15 mins/mo)',
        'Basic Text-to-Video generation',
        'Standard community support',
        'Zenxify watermark on free tier',
      ],
    },
    {
      id: 'creator',
      name: 'Creator',
      subtitle: 'For individual creators, YouTubers & agencies.',
      priceMonthly: '$29',
      priceAnnual: '$24',
      period: 'per month',
      badge: 'Most Popular',
      isPopular: true,
      ctaText: 'Unlock Creator Studio',
      ctaVariant: 'primary' as const,
      features: [
        'Unlimited 4K 60fps exports',
        'No watermarks',
        'Unlimited AI auto-captions & Hormozi styles',
        'Real-time background removal (rotoscoping)',
        'AI Voice cloning & 80+ neural voices',
        '100GB cloud storage',
        'Commercial usage rights',
        'Priority GPU generation queue',
      ],
    },
    {
      id: 'studio',
      name: 'Studio',
      subtitle: 'For creative teams, brands and production houses.',
      priceMonthly: '$89',
      priceAnnual: '$74',
      period: 'per month',
      badge: 'Teams & Scale',
      isPopular: false,
      ctaText: 'Get Studio License',
      ctaVariant: 'outline' as const,
      features: [
        'Everything in Creator, plus:',
        '5 Team multiplayer seats included',
        'Custom Brand Kits, fonts & color tokens',
        'Frame-accurate collaborative review & approvals',
        'Dedicated Enterprise GPU clusters',
        '1TB cloud asset storage',
        'Custom AI avatar training',
        'Dedicated account manager & SLA',
      ],
    },
  ];

  return (
    <section id="pricing" className="py-24 bg-surface-soft/40 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <Badge variant="violet" size="md" className="mb-3">
            Transparent Investment
          </Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-surface-text">
            Simple Plans for <span className="text-gradient-purple-vivid">Limitless Creation</span>
          </h2>
          <p className="mt-4 text-base sm:text-lg text-surface-muted">
            Start completely free. Upgrade when you need uncompressed 4K exports and dedicated high-speed neural rendering.
          </p>

          {/* Billing Interval Switch */}
          <div className="mt-8 inline-flex items-center gap-3 bg-white p-1.5 rounded-full border border-surface-border shadow-sm">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all ${
                !isAnnual
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-surface-muted hover:text-surface-text'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 rounded-full text-xs font-bold transition-all flex items-center gap-1.5 ${
                isAnnual
                  ? 'bg-violet-600 text-white shadow-sm'
                  : 'text-surface-muted hover:text-surface-text'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] px-2 py-0.5 rounded-full font-extrabold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`relative rounded-3xl bg-white p-8 flex flex-col justify-between transition-all duration-300 ${
                tier.isPopular
                  ? 'border-2 border-violet-500 shadow-2xl shadow-violet-500/15 ring-4 ring-violet-50'
                  : 'border border-surface-border shadow-card hover:shadow-card-hover hover:border-violet-200'
              }`}
            >
              {/* Floating Most Popular Badge */}
              {tier.badge && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="bg-gradient-to-r from-violet-600 to-purple-600 text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-md shadow-violet-500/25 flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    {tier.badge}
                  </span>
                </div>
              )}

              <div>
                <h3 className="text-xl font-extrabold text-surface-text mb-1">
                  {tier.name}
                </h3>
                <p className="text-xs text-surface-muted min-h-[36px]">
                  {tier.subtitle}
                </p>

                {/* Price Display */}
                <div className="my-6 flex items-baseline gap-1">
                  <span className="text-4xl sm:text-5xl font-black text-surface-text">
                    {isAnnual ? tier.priceAnnual : tier.priceMonthly}
                  </span>
                  <span className="text-xs text-surface-muted font-medium">
                    /{tier.period}
                  </span>
                </div>

                {/* CTA Button */}
                <Button
                  variant={tier.ctaVariant}
                  size="md"
                  onClick={onOpenStudio}
                  glow={tier.isPopular}
                  className="w-full mb-8 font-bold"
                >
                  {tier.ctaText}
                </Button>

                {/* Feature Checklist */}
                <div className="space-y-3 pt-4 border-t border-surface-border">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-surface-subtle">
                    Included Features:
                  </p>
                  {tier.features.map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-2.5 text-xs text-surface-text font-medium">
                      <Check className="w-4 h-4 text-violet-600 flex-shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom Guarantee */}
              <div className="mt-8 pt-4 border-t border-surface-border/60 flex items-center justify-center gap-1.5 text-[11px] text-surface-muted">
                <ShieldCheck className="w-3.5 h-3.5 text-violet-600" />
                <span>14-day money back guarantee</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
