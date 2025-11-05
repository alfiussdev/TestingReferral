'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';

interface AffiliateButtonProps {
  productId: string;
  affiliateLink: string;
  locale: 'en' | 'es';
}

export default function AffiliateButton({ productId, affiliateLink, locale }: AffiliateButtonProps) {
  const t = useTranslations('product');
  const [isTracking, setIsTracking] = useState(false);

  const handleClick = async () => {
    if (isTracking) return;
    setIsTracking(true);

    // Track the click
    try {
      await fetch('/api/clicks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ productId }),
      });
    } catch (error) {
      console.error('Failed to track click:', error);
    } finally {
      setIsTracking(false);
    }

    // Open affiliate link
    window.open(affiliateLink, '_blank', 'noopener,noreferrer');
  };

  return (
    <button
      onClick={handleClick}
      disabled={isTracking}
      className="w-full md:w-auto px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition font-semibold text-lg disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {isTracking ? (locale === 'en' ? 'Opening...' : 'Abriendo...') : t('buyNow')}
    </button>
  );
}
