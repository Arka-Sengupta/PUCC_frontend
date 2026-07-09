import "../../assets/styles/carousel.css";
import { useRef, useEffect } from "react";
import banner2 from "../../assets/images/Sanchar_Banne.jpg";
import banner1 from "../../assets/videos/PuccVideoNoSound_gwr_video_mvp.mp4";
import banner3 from "../../assets/images/Sanchar_Banne.jpg";

type CarouselItem = {
  id: number;
  src: string;
  alt: string;
  type: "image" | "video";
};

const carouselData: CarouselItem[] = [
  { id: 1, src: banner1, alt: "Banner 1", type: "video" },
  { id: 2, src: banner2, alt: "Banner 2", type: "image" },
  { id: 3, src: banner3, alt: "Banner 3", type: "image" },
];

const HeroCarousel = () => {
  const nextButtonRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const carouselElement = document.getElementById("mainCarousel");

    const handleSlide = (event: any) => {
      const activeSlide = event.relatedTarget;
      const video = activeSlide.querySelector("video");
      if (video) {
        video.currentTime = 0; // Reset video to the beginning
        video.play().catch((e: any) => console.log("Autoplay prevented:", e));
      }
    };

    carouselElement?.addEventListener("slid.bs.carousel", handleSlide);
    return () => {
      carouselElement?.removeEventListener("slid.bs.carousel", handleSlide);
    };
  }, []);

  return (
    <div
      id="mainCarousel"
      className="carousel slide custom-carousel"
      data-bs-ride="carousel"
      data-bs-interval="3000"
    >
      {/* INDICATORS */}
      <div className="carousel-indicators">
        {carouselData.map((item, index) => (
          <button
            key={item.id}
            type="button"
            data-bs-target="#mainCarousel"
            data-bs-slide-to={index}
            className={index === 0 ? "active" : ""}
            aria-current={index === 0 ? "true" : undefined}
            aria-label={`Slide ${index + 1}`}
          ></button>
        ))}
      </div>

      {/* SLIDES */}
      <div className="carousel-inner">
        {carouselData.map((item, index) => (
          <div
            key={item.id}
            className={`carousel-item ${index === 0 ? "active" : ""}`}
            data-bs-interval={item.type === "video" ? "999999" : "3000"}
          >
            {item.type === "video" ? (
              <video
                src={item.src}
                className="carousel-image"
                autoPlay
                muted
                playsInline
                onEnded={() => nextButtonRef.current?.click()}
              />
            ) : (
              <img
                src={item.src}
                alt={item.alt}
                className="carousel-image"
              />
            )}
          </div>
        ))}
      </div>

      {/* PREVIOUS BUTTON */}
      <button
        className="carousel-control-prev"
        type="button"
        data-bs-target="#mainCarousel"
        data-bs-slide="prev"
      >
        <span className="carousel-control-prev-icon"></span>
      </button>

      {/* NEXT BUTTON */}
      <button
        ref={nextButtonRef}
        className="carousel-control-next"
        type="button"
        data-bs-target="#mainCarousel"
        data-bs-slide="next"
      >
        <span className="carousel-control-next-icon"></span>
      </button>
    </div>
  );
};

export default HeroCarousel;