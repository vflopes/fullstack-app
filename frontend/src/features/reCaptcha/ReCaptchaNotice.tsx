import React from "react";
import { Trans, useTranslation } from "react-i18next";

const ReCaptchaNotice: React.FC = () => {
  const { t } = useTranslation();
  return (
    <p className="text-xs text-muted-foreground max-w-sm">
      <Trans t={t} i18nKey="reCaptchaNotice">
        This site is protected by reCAPTCHA and the Google&nbsp;
        <a
          href="https://policies.google.com/privacy"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-4"
        >
          Privacy Policy
        </a>
        &nbsp;and&nbsp;
        <a
          href="https://policies.google.com/terms"
          target="_blank"
          rel="noopener noreferrer"
          className="text-primary underline underline-offset-4"
        >
          Terms of Service
        </a>
        &nbsp;apply.
      </Trans>
    </p>
  );
};

export default ReCaptchaNotice;
