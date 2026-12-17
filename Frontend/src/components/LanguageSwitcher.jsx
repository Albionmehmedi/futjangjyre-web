import { useLanguage } from "../context/LanguageContext";

function LanguageSwitcher() {
    const { language, changeLanguage } = useLanguage();

    return (
        <div className="flex items-center gap-2 text-xs tracking-widest sticky ">

            <button
                type="button"
                onClick={() => changeLanguage("en")}
                aria-pressed={language === "en"}
                className={`transition-colors ${
                    language === "en"
                        ? "text-red-600 font-bold"
                        : "text-gray-400 hover:text-white"
                }`}
            >
                EN
            </button>

            <span className="text-gray-600">/</span>

            <button
                type="button"
                onClick={() => changeLanguage("alb")}
                aria-pressed={language === "alb"}
                className={`transition-colors ${
                    language === "alb"
                        ? "text-red-600 font-bold"
                        : "text-gray-400 hover:text-white"
                }`}
            >
                ALB
            </button>

        </div>
    );
}

export default LanguageSwitcher;