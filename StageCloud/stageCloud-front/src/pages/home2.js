import React, { useEffect, useState, useRef } from "react";
import Flickity from "flickity";
import "flickity/css/flickity.css";
import { useLocation } from "react-router-dom";

const sliderData = [
  { img: "/assets/images/slide-1.jpg", title: "As we Passed, I remarked", text: "A beautiful church-spire rising above some old elms in the park..." },
  { img: "/assets/images/slide-2.jpg", title: "He made his passenger captain of one", text: "Now the races of these two have been for some ages utterly extinct..." },
  { img: "/assets/images/slide-3.jpg" },
  { img: "/assets/images/slide-4.jpg", title: "At length one of them called out in a clear", text: "Just then her head struck against the roof of the hall..." },
  { img: "/assets/images/slide-5.jpg", title: "For good, too though, in consequence", text: "She gave my mother such a turn, that I have always been convinced..." },
];

const Home2 = () => {
  const location = useLocation();
  const loginSuccessMessage = location.state?.loginSuccessMessage || null;
  const [successMessage, setSuccessMessage] = useState(loginSuccessMessage);

  const carouselRef = useRef(null);

  useEffect(() => {
    let flickityInstance;
    if (carouselRef.current) {
      flickityInstance = new Flickity(carouselRef.current, {
        autoPlay: 5000,
        wrapAround: true,
        pageDots: true,
        prevNextButtons: true,
        imagesLoaded: true,
        cellAlign: "center",
        contain: true,
      });
    }
    return () => {
      if (flickityInstance) flickityInstance.destroy();
    };
  }, []);

  useEffect(() => {
    if (successMessage) {
      const timer = setTimeout(() => setSuccessMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [successMessage]);

  return (
    <div
      style={{
        position: "relative",
        backgroundImage: `url("/assets/images/bg-top.png"), url("/assets/images/bg-bottom.png")`,
        backgroundSize: "cover, cover",
        backgroundPosition: "center, center",
        backgroundRepeat: "no-repeat, no-repeat",
        width: "100%",
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      <div style={{ position: "relative", zIndex: 2, padding: "20px" }}>
        {/* Message de succès */}
        {successMessage && (
          <div
            style={{
              backgroundColor: "#d4edda",
              color: "#155724",
              border: "1px solid #c3e6cb",
              padding: "10px 20px",
              marginBottom: "20px",
              borderRadius: "5px",
              textAlign: "center",
              fontWeight: "bold",
              fontSize: "1.1em",
            }}
          >
            {successMessage}
          </div>
        )}

        <div className="nk-gap-2"></div>
        <div className="container">
          {/* Slider */}
          <div
            ref={carouselRef}
            className="nk-image-slider"
            style={{
              width: "100%",
              maxWidth: "1200px",
              margin: "0 auto",
              height: "450px",
              position: "relative",
              backgroundColor: "black",
            }}
          >
            {sliderData.map((slide, index) => (
              <div
                key={index}
                className="nk-image-slider-item"
                style={{
                  position: "relative",
                  width: "100%",
                  height: "450px",
                  flex: "0 0 100%",
                  boxSizing: "border-box",
                }}
              >
                <img
                  src={slide.img}
                  alt={slide.title || "Slider image"}
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                    display: "block",
                  }}
                />
                {slide.title && (
                  <div
                    style={{
                      position: "absolute",
                      bottom: "20px",
                      left: "20px",
                      right: "20px",
                      backgroundColor: "rgba(0, 0, 0, 0.6)",
                      padding: "20px",
                      borderRadius: "8px",
                      color: "white",
                    }}
                  >
                    <h3 style={{ margin: 0, fontSize: "2em" }}>{slide.title}</h3>
                    <p style={{ marginTop: "10px", fontSize: "1em", lineHeight: "1.4" }}>
                      {slide.text}
                    </p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="nk-gap-2"></div>

          {/* Categories */}
          <div
            className="row vertical-gap"
            style={{
              marginTop: "30px",
              display: "flex",
              justifyContent: "center",
            }}
          >
            {[
              { img: "/assets/images/nintendo.png", name: "Nintendo" },
              { img: "/assets/images/ps5.png", name: "PS5" },
              { img: "/assets/images/xbox.png", name: "Xbox" },
            ].map((cat, idx) => (
              <div className="col-lg-3 col-md-6" key={idx}>
                <div
                  className="nk-feature-1 text-center"
                  style={{
                    backgroundColor: "#2a2a2a",
                    padding: "20px",
                    borderRadius: "8px",
                    boxShadow: "0 2px 5px rgba(0, 0, 0, 0.5)",
                    marginBottom: "20px",
                  }}
                >
                  <div className="nk-feature-icon">
                    <img src={cat.img} alt={cat.name} style={{ maxWidth: "80px" }} />
                  </div>
                  <div className="nk-feature-cont">
                    <h3 className="nk-feature-title" style={{ color: "#ccc", fontSize: "1.2em" }}>
                      <a href="#" style={{ color: "#ccc", textDecoration: "none" }}>
                        {cat.name}
                      </a>
                    </h3>
                    <h4 className="nk-feature-title text-main-1" style={{ fontSize: "1em" }}>
                      <a href="#" style={{ color: "#d7163a", textDecoration: "none" }}>
                        View Games
                      </a>
                    </h4>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="nk-gap-2"></div>
      </div>
    </div>
  );
};

export default Home2;
