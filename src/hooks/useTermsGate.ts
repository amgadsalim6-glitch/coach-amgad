import { useCallback, useState } from 'react';
import { TERMS_VERSION } from '../data/siteContent';

export function useTermsGate() {
  // Always starts false on every visit and page refresh (React session state only).
  const [hasAccepted, setHasAccepted] = useState(false);
  const [isReviewModalOpen, setIsReviewModalOpen] = useState(false);

  const acceptTerms = useCallback(() => {
    setHasAccepted(true);
    setIsReviewModalOpen(false);
  }, []);

  const openTermsReview = useCallback(() => {
    setIsReviewModalOpen(true);
  }, []);

  const closeTermsReview = useCallback(() => {
    setIsReviewModalOpen(false);
  }, []);

  return {
    hasAccepted,
    termsVersion: TERMS_VERSION,
    isReviewModalOpen,
    acceptTerms,
    openTermsReview,
    closeTermsReview,
  };
}
