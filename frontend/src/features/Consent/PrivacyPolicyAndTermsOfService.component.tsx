import React, { lazy, useState } from "react";
import DocumentConsent from "@/features/Consent/DocumentConsent.component";
import { Trans, useTranslation } from "react-i18next";
import useCurrentLanguage from "@/hooks/useCurrentLanguage";

const PrivacyPolicyTranslation: Record<
  string,
  React.LazyExoticComponent<React.FC>
> = {
  en: lazy(() => import("@/features/Consent/Documents/PrivacyPolicy.en")),
};

const TermsOfServiceTranslation: Record<
  string,
  React.LazyExoticComponent<React.FC>
> = {
  en: lazy(() => import("@/features/Consent/Documents/TermsOfService.en")),
};

const getDocumentByLocale = (
  locale: string,
  translations: Record<string, React.LazyExoticComponent<React.FC>>,
) => {
  return translations[locale as keyof typeof translations] || translations.en;
};

interface PrivacyPolicyAndTermsOfServiceProps {
  onConsentChange: (given: boolean) => void;
}

const PrivacyPolicyAndTermsOfService: React.FC<
  PrivacyPolicyAndTermsOfServiceProps
> = ({ onConsentChange }) => {
  const [openPrivacyPolicy, setOpenPrivacyPolicy] = useState(false);
  const [openTermsOfService, setOpenTermsOfService] = useState(false);

  const { t } = useTranslation();
  const currentLanguage = useCurrentLanguage();

  return (
    <DocumentConsent
      id="privacy-policy-and-terms-of-service-consent"
      label={
        <Trans
          i18nKey="consent.agreement"
          t={t}
          components={{
            PrivacyPolicyLink: (
              <a
                href="/privacy-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4"
                onClick={(e) => {
                  e.preventDefault();
                  setOpenPrivacyPolicy(true);
                }}
              />
            ),
            TermsOfServiceLink: (
              <a
                href="/terms-of-service"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary underline underline-offset-4"
                onClick={(e) => {
                  e.preventDefault();
                  setOpenTermsOfService(true);
                }}
              />
            ),
          }}
        />
      }
      documents={[
        {
          title: t("consent.privacyPolicy"),
          content: getDocumentByLocale(
            currentLanguage,
            PrivacyPolicyTranslation,
          ),
          open: openPrivacyPolicy,
          onOpenChange: setOpenPrivacyPolicy,
        },
        {
          title: t("consent.termsOfService"),
          content: getDocumentByLocale(
            currentLanguage,
            TermsOfServiceTranslation,
          ),
          open: openTermsOfService,
          onOpenChange: setOpenTermsOfService,
        },
      ]}
      onConsentGiven={() => onConsentChange(true)}
      onConsentDenied={() => onConsentChange(false)}
    />
  );
};

export default PrivacyPolicyAndTermsOfService;
