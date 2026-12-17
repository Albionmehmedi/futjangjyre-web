import { useState, useEffect } from "react";

function About() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col text-white justify-center mt-20 md:mt-36 mb-10 md:mb-14">
      <div className="h-64 md:h-80 lg:h-96 bg-[url(/images/Hero_About.png)] bg-center bg-cover brightness-70 flex flex-col justify-center items-center px-4">
        <h1 className="text-xl md:text-2xl mb-4">About Futja Ngjyrë</h1>
        <p className="w-full md:w-2/3 text-center text-sm md:text-base">
          Futja Ngjyre is a cultural organization based in Mitrovica, Kosovo.
          Since 2015 we have been creating public art, organizing festivals,
          workshops, and community programs that activate public spaces and
          support emerging artists. Our work connects youth, artists, and
          communities through street art, cultural production, and creative
          collaboration. design projects that are visually strong and socially
          grounded.
        </p>
      </div>

      <div className="flex flex-col justify-center text-center mt-20 md:mt-36 mb-10 md:mb-14 px-4">
        <h1 className="text-xl md:text-2xl mb-4">Our Space</h1>

        <p className="mb-10 md:mb-14 w-full md:w-2/3 text-center self-center text-sm md:text-base">
          Futja Ngjyre operates from its dedicated creative space in the Fatime
          Xhaka area of Mitrovica. In 2023, we transformed a previously unused
          municipal building into a functional base for our programs and daily
          operations. Spanning approximately 220 m², the space supports
          workshops, design and print work, photo and video production, and
          project coordination. It serves as the preparation site for murals,
          training cycles, media production, and community events connected to
          Nomad Festival, Promaja, and Futja Zanat. While primarily dedicated to
          Futja Ngjyre activities, we collaborate with local NGOs, artists, and
          initiatives whose work aligns with our focus.
        </p>

        <div className="relative h-64 md:h-96 lg:h-160 mt-10 md:mt-14 overflow-hidden">
          {[
            "/images/Hero_Space.png",
            "/images/space-01.jpg",
            "/images/space-02.jpg",
            "/images/space-03.jpg",
            "/images/space-04.jpg",
            "/images/space-05.jpg",
            "/images/space-06.jpg",
            "/images/space-07.jpg",
            "/images/space-08.jpg",
            "/images/space-09.jpg",
            "/images/space-10.jpg",
            "/images/space-11.jpg",
            "/images/space-12.jpg",
            "/images/space-13.jpg",
            "/images/space-14.jpg",
            "/images/space-15.jpg",
            "/images/space-16.jpg",
            "/images/space-17.jpg",
            "/images/space-18.jpg",
            "/images/space-19.jpg",
          ].map((image, index) => (
            <div
              key={image}
              className={`absolute inset-0 bg-center bg-cover brightness-70 transition-opacity duration-[1000ms] ease-in-out ${
                currentSlide === index ? "opacity-100" : "opacity-0"
              }`}
              style={{ backgroundImage: `url(${image})` }}
            />
          ))}

          <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2 z-10">
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                aria-label={`Go to image ${index + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentSlide === index
                    ? "w-6 bg-white"
                    : "w-2 bg-white/50 hover:bg-white"
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-sm md:text-base mt-4">
          For collaboration or inquiries regarding use of the space, contact
          info@futjangjyre.com Access is considered based on purpose and
          availability.
        </p>
      </div>
    </div>
  );
}
export default About;
