import "../../assets/styles/header-main.css";

import ashokLogo from "../../assets/images/ashok.png";
import puccLogo from "../../assets/images/pucc_logo.png";
import digitalIndia from "../../assets/images/digital_india1.png";
import React from "react";

const HeaderMain = () => {
  // Preventing right click options menu
  const handleContextMenu = () =>{(
    e: React.MouseEvent<HTMLImageElement>) =>{
      e.preventDefault();
    }
  };
  // Preventing dragging the image
  const handleDragStart = (e: React.DragEvent<HTMLImageElement>) => {
    e.preventDefault();
  };
  return (
    <section className="header-main">

      <div className="header-main-container">

        {/* LEFT LOGOS */}
        <div className="header-logos">

          <img
            src={ashokLogo}
            alt="Ashok"
            className="logo-small disable-image-options"
            onContextMenu={handleContextMenu}
            onDragStart={handleDragStart}
          />

          <div className="logo-divider"></div>

          <img
            src={puccLogo}
            alt="PUCC"
            className="logo-medium disable-image-options"
            onContextMenu={handleContextMenu}
            onDragStart={handleDragStart}
          />

          <div className="logo-divider"></div>

          <img
            src={digitalIndia}
            alt="Digital India"
            className="logo-large disable-image-options"
            onContextMenu={handleContextMenu}
            onDragStart={handleDragStart}
          />

        </div>

        {/* CENTER TEXT */}
        <div className="header-title">

          <h1>
            MINISTRY OF ROAD TRANSPORT
            AND HIGHWAYS
          </h1>

          <p>
            Government of India
          </p>

        </div>

      </div>

    </section>
  );
};

export default HeaderMain;