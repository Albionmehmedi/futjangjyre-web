import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import articles from "../data/articles";
import { useLanguage } from "../context/LanguageContext";
import LanguageSwitcher from "../components/LanguageSwitcher";

function Article() {
  const { slug } = useParams();
  const { language } = useLanguage();

  const article = articles.find((item) => item.slug === slug);

  const [activeImage, setActiveImage] = useState(0);

  const interfaceText = {
    en: {
      back: "← BACK TO ARTICLES",
      project: "PROJECT",
      share: "SHARE ARTICLE ↗",
      copied: "Article link copied!",
      copyError: "Unable to copy article link.",
      notFound: "ARTICLE NOT FOUND",
    },
    alb: {
      back: "← KTHEHU TE ARTIKUJT",
      project: "PROJEKTI",
      share: "SHPËRNDAJE ARTIKULLIN ↗",
      copied: "Linku i artikullit u kopjua!",
      copyError: "Linku nuk mund të kopjohej.",
      notFound: "ARTIKULLI NUK U GJET",
    },
  };

  const t = interfaceText[language];

  if (!article) {
    return (
      <main className="min-h-screen bg-black text-white flex flex-col items-center justify-center gap-6">
        <h1 className="text-4xl font-black uppercase">{t.notFound}</h1>

        <Link
          to="/articles"
          className="text-red-600 hover:text-white transition-colors"
        >
          {t.back}
        </Link>
      </main>
    );
  }

  const translation = article.translations?.[language];

  if (!translation) {
    return (
      <main className="min-h-screen bg-black text-white flex items-center justify-center">
        <h1 className="text-2xl font-bold">Article translation unavailable.</h1>
      </main>
    );
  }
  const gallery = article.gallery || [];

  const nextImage = () => {
    setActiveImage((prev) => (prev + 1) % gallery.length);
  };

  const previousImage = () => {
    setActiveImage((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const getCaption = (image) =>
    typeof image.caption === "string"
      ? image.caption
      : image.caption?.[language] || "";

  const shareArticle = async () => {
    const url = window.location.href;

    try {
      if (navigator.share) {
        await navigator.share({
          title: translation.title,
          url,
        });
      } else {
        await navigator.clipboard.writeText(url);
        alert(t.copied);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
        alert(t.copyError);
      }
    }
  };

  return (
    
    <main className="min-h-screen bg-black text-white px-5 md:px-12 lg:px-20 py-10">
      {/* BACK TO ARTICLES */}
      <LanguageSwitcher />
      <div className="max-w-7xl mx-auto mb-12">
        <Link
          to="/articles"
          className="text-xs tracking-widest text-gray-400 hover:text-red-600 transition-colors"
        >
          {t.back}
        </Link>
      </div>

      {/* ARTICLE INTRODUCTION */}

      <section className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 mb-20">
        {/* TITLE */}

        <div className="flex flex-col justify-center">
          <p className="text-red-600 text-xs tracking-[0.25em] mb-7">
            {article.project} / {article.location}
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase leading-[0.95] tracking-tight mb-7">
            {translation.title}
          </h1>

          <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
            {translation.subtitle}
          </p>

          <div className="flex flex-col gap-2 text-xs text-gray-500 mt-10">
            <span>
              {language === "en" ? "Written by" : "Shkruar nga"}{" "}
              {article.author}
            </span>

            <span>{translation.date}</span>
          </div>
        </div>

        {/* GALLERY */}

        {gallery.length > 0 && (
          <div className="min-w-full">
            <div className="relative aspect-[4/3] bg-neutral-900 overflow-hidden ">
              <img
                src={gallery[activeImage].src}
                alt={getCaption(gallery[activeImage])}
                className="w-full h-full object-cover"
              />

              {gallery.length > 1 && (
                <>
                  <button
                    onClick={previousImage}
                    aria-label="Previous image"
                    className="absolute left-0 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-red-600 text-white w-10 h-12 text-3xl transition-colors"
                  >
                    ‹
                  </button>

                  <button
                    onClick={nextImage}
                    aria-label="Next image"
                    className="absolute right-0 top-1/2 -translate-y-1/2 bg-black/70 hover:bg-red-600 text-white w-10 h-12 text-3xl transition-colors"
                  >
                    ›
                  </button>

                  <span className="absolute bottom-4 right-4 bg-black/70 px-3 py-2 text-xs">
                    {String(activeImage + 1).padStart(2, "0")} /{" "}
                    {String(gallery.length).padStart(2, "0")}
                  </span>
                </>
              )}
            </div>

            {gallery.length > 1 && (
              <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                {gallery.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Show image ${index + 1}`}
                    className={`flex-shrink-0 w-16 md:w-20 aspect-square overflow-hidden border-2 transition-opacity ${
                      activeImage === index
                        ? "border-red-600 opacity-100"
                        : "border-transparent opacity-50 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={image.src}
                      alt={getCaption(image)}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <p className="text-right text-xs text-gray-500 mt-3">
              {getCaption(gallery[activeImage])}
            </p>
          </div>
        )}
      </section>

      {/* ARTICLE BODY */}

      <section className="max-w-6xl mx-auto grid lg:grid-cols-[220px_1fr] gap-10 lg:gap-20">
        {/* SIDEBAR */}

        <aside className="text-xs text-gray-500 lg:sticky lg:top-10 lg:self-start">
          <p className="text-white font-bold tracking-widest mb-3">
            {t.project}
          </p>

          <p>{article.project}</p>
          <p>{article.location}</p>

          <button
            onClick={shareArticle}
            className="mt-8 text-white hover:text-red-600 transition-colors"
          >
            {t.share}
          </button>
        </aside>

        {/* ARTICLE TEXT */}

        <article className="max-w-3xl">
          {translation.content.map((block, index) => {
            if (block.type === "heading") {
              return (
                <h2
                  key={index}
                  className="text-2xl md:text-3xl font-bold uppercase leading-tight border-t border-neutral-800 pt-8 mt-14 mb-7"
                >
                  {block.text}
                </h2>
              );
            }

            if (block.type === "quote") {
              return (
                <blockquote
                  key={index}
                  className="border-l-4 border-red-600 pl-6 my-12 text-xl md:text-2xl font-bold leading-relaxed"
                >
                  {block.text}
                </blockquote>
              );
            }

            if (block.type === "paragraph") {
              return (
                <p
                  key={index}
                  className="text-gray-300 text-sm md:text-base leading-[1.9] mb-6"
                >
                  {block.text}
                </p>
              );
            }

            return null;
          })}
        </article>
      </section>

      {/* BOTTOM NAVIGATION */}

      <footer className="max-w-7xl mx-auto border-t border-neutral-800 mt-24 pt-8 flex justify-between items-center">
        <Link
          to="/articles"
          className="text-xs tracking-widest hover:text-red-600 transition-colors"
        >
          {t.back}
        </Link>

        <span className="text-xs tracking-widest text-gray-500">
          FUTJA NGJYRË
        </span>
      </footer>
    </main>
  );
}

export default Article;
