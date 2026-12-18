import { Link } from "react-router-dom";
import articles from "../data/articles";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "../components/LanguageSwitcher";

function Articles() {
  const { language } = useLanguage();

  const sortedArticles = [...articles].sort(
    (a, b) => new Date(b.publishedAt) - new Date(a.publishedAt),
  );

  const latestArticle = sortedArticles[0];

  const latest = latestArticle?.translations?.[language];

  const remainingArticles = sortedArticles.slice(1);



  const text = {
    en: {
      heading: "Articles",
      intro:
        "Stories, documentation and updates from our projects, people and community.",
      latest: "Latest article",
      previous: "Previous articles",
      by: "By",
      read: "READ ARTICLE →",
      more: "READ MORE →",
      empty: "No articles available yet.",
    },
    alb: {
      heading: "Artikuj",
      intro:
        "Tregime, dokumentime dhe përditësime nga projektet tona, njerëzit dhe komuniteti.",
      latest: "Artikulli i fundit",
      previous: "Artikujt e mëparshëm",
      by: "Nga",
      read: "LEXO ARTIKULLIN →",
      more: "LEXO MË SHUMË →",
      empty: "Ende nuk ka artikuj.",
    },
  };

  const t = text[language];

  const getCaption = (image) =>
    typeof image.caption === "string"
      ? image.caption
      : image.caption?.[language] || "";

  return (
    
    <main className="min-h-screen bg-black text-white px-5 md:px-12 lg:px-20 py-16">
        <LanguageSwitcher />
      <header className="max-w-7xl mx-auto mb-16">
        <p className="text-red-600 text-xs tracking-[0.3em] mb-4">
          FUTJA NGJYRË / {language === "en" ? "STORIES" : "TREGIME"}
        </p>

        <h1 className="text-5xl md:text-7xl font-black uppercase tracking-tight">
          {t.heading}
          <span className="text-red-600">.</span>
        </h1>

        <p className="text-gray-400 max-w-xl mt-5 leading-relaxed">{t.intro}</p>
      </header>

      {latestArticle && (
        <section className="max-w-7xl mx-auto mb-24">
          <div className="flex items-center gap-3 mb-8">
            <span className="w-8 h-[2px] bg-red-600" />
            <p className="text-xs tracking-[0.25em] uppercase">{t.latest}</p>
          </div>

          <Link
            to={`/articles/${latestArticle.slug}`}
            className="grid md:grid-cols-2 gap-8 lg:gap-14 group"
          >
            <div className="overflow-hidden bg-neutral-900 aspect-[4/3]">
              {latestArticle.gallery?.[0] && (
                <img
                  src={latestArticle.gallery[0].src}
                  alt={getCaption(latestArticle.gallery[0])}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              )}
            </div>

            <div className="flex flex-col justify-center">
              <p className="text-red-600 text-xs tracking-widest mb-5">
                {latestArticle.project} / {latestArticle.location}
              </p>

              <h2 className="text-3xl md:text-5xl font-black uppercase leading-tight mb-6 group-hover:text-red-600 transition-colors">
                {latest.title}
              </h2>

              <p className="text-gray-400 leading-relaxed mb-8">
                {latest.description}
              </p>

              <div className="flex flex-wrap gap-5 text-xs text-gray-500 mb-8">
                <span>
                  {t.by} {latestArticle.author}
                </span>
                <span>{latest.date}</span>
              </div>

              <span className="text-sm tracking-widest border-b border-red-600 pb-2 w-fit">
                {t.read}
              </span>
            </div>
          </Link>
        </section>
      )}

      {remainingArticles.length > 0 && (
        <section className="max-w-7xl mx-auto">
          <div className="border-t border-neutral-800 pt-8 mb-10">
            <h2 className="text-2xl md:text-3xl font-bold uppercase">
              {t.previous}
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14">
            {remainingArticles.map((article) => {
              const translation = article.translations[language];

              return (
                
                <article key={article.id}>
                  <Link
                    to={`/articles/${article.slug}`}
                    className="group block"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-neutral-900 mb-5">
                      {article.gallery?.[0] && (
                        <img
                          src={article.gallery[0].src}
                          alt={getCaption(article.gallery[0])}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      )}
                    </div>

                    <p className="text-red-600 text-xs tracking-widest mb-3">
                      {article.project}
                    </p>

                    <h3 className="text-xl md:text-2xl font-bold uppercase leading-tight mb-4 group-hover:text-red-600 transition-colors">
                      {translation.title}
                    </h3>

                    <p className="text-gray-400 text-sm leading-relaxed mb-5">
                      {translation.description}
                    </p>

                    <div className="flex gap-4 text-xs text-gray-500 mb-5">
                      <span>
                        {t.by} {article.author}
                      </span>
                      <span>{translation.date}</span>
                    </div>

                    <span className="text-xs tracking-widest border-b border-neutral-700 pb-2">
                      {t.more}
                    </span>
                  </Link>
                </article>
              );
            })}
          </div>
        </section>
      )}

      {sortedArticles.length === 0 && (
        <p className="text-gray-500 text-center py-20">{t.empty}</p>
      )}
    </main>
  );
}

export default Articles;
