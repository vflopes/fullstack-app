import { useTranslation } from "react-i18next";

const aliases = {
  "en-US": "en",
  "en-GB": "en",
};

const useCurrentLanguage = (): string => {
  const { i18n } = useTranslation();
  return aliases[i18n.language as keyof typeof aliases] || i18n.language;
};

export default useCurrentLanguage;
