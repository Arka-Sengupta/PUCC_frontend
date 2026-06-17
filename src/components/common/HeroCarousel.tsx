import "../../assets/styles/carousel.css";

import banner1 from "../../assets/images/Sanchar_Banne.jpg";
import banner2 from "../../assets/images/Sanchar_Banne.jpg";
import banner3 from "../../assets/images/Sanchar_Banne.jpg";

type CarouselItem = {
  id: number;
  image: string;
  alt: string;
};

const carouselData: CarouselItem[] = [
  {
    id: 1,
    image: banner1,
    alt: "Banner 1",
  },

  {
    id: 2,
    image: banner2,
    alt: "Banner 2",
  },

  {
    id: 3,
    image: banner3,
    alt: "Banner 3",
  },
];

const HeroCarousel = () => {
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
            aria-current={
              index === 0 ? "true" : undefined
            }
            aria-label={`Slide ${index + 1}`}
          ></button>

        ))}

      </div>

      {/* SLIDES */}

      <div className="carousel-inner">

        {carouselData.map((item, index) => (

          <div
            key={item.id}
            className={`carousel-item ${
              index === 0 ? "active" : ""
            }`}
          >

            <img
              src={item.image}
              alt={item.alt}
              className="carousel-image"
            />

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