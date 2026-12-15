import i18n from "i18next";
import I18nextBrowserLanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

import enHome from "~/locales/en/home.json";
import enPolicy from "~/locales/en/policy.json";
import ruHome from "~/locales/ru/home.json";
import ruPolicy from "~/locales/ru/policy.json";

const getInitialLanguage = () => {
	if (typeof window === "undefined") {
		return "en";
	}

	const storedLng = localStorage.getItem("i18nextLng");
	if (storedLng) {
		return storedLng;
	}

	const browserLng = navigator.language.split("-")[0];
	
	const supportedLngs = ["en", "ru"];
	return supportedLngs.includes(browserLng) ? browserLng : "en";
};

i18n
	.use(I18nextBrowserLanguageDetector)
	.use(initReactI18next)
	.init({
		lng: getInitialLanguage(),
		fallbackLng: "en",
		interpolation: { escapeValue: false },
		ns: ["policy", "home"],
		defaultNS: "home",
		resources: {
			ru: {
				policy: ruPolicy,
				home: ruHome,
			},
			en: {
				policy: enPolicy,
				home: enHome,
			},
		},
		detection: {
			order: ["navigator", "htmlTag", "localStorage"],
			lookupQuerystring: "lng",
			lookupCookie: "i18next",
			lookupLocalStorage: "i18nextLng",
			caches: [],
		},
	});

export default i18n;
