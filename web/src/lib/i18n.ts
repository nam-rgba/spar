import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import be from "i18next-http-backend";

i18n
  .use(be)
  .use(initReactI18next)
  .init({
    lng: "vi",
    fallbackLng: false,
    ns: ["common"],
    backend: {
      loadPath: "/locales/{{lng}}/{{ns}}.json",
    },
    interpolation: {
      escapeValue: false,
    },
    react: {
      useSuspense: true,
    },
  });

export default i18n;
