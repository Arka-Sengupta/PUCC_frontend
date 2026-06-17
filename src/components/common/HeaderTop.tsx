import { useState } from "react";

import "../../assets/styles/header-top.css";

import {
  FaHome,
  FaForward,
  FaGlobe,
  FaChevronDown,
} from "react-icons/fa";

const HeaderTop = () => {
  const [showLang, setShowLang] = useState(false);

  const [selectedLang, setSelectedLang] =
    useState("EN");

  const handleLanguage = (
    code: string,
    label: string
  ) => {
    setSelectedLang(label);

    setShowLang(false);

    console.log(code);
  };

  return (
    <header className="top-header">

      <div className="container-fluid">

        <div className="row align-items-center">

          {/* LEFT */}
          <div className="col-lg-6 col-md-12">

            <div className="marquee-wrapper">

              <p className="marquee-text">
                Online PUC Application
              </p>

            </div>

          </div>

          {/* RIGHT */}
          <div className="col-lg-6 col-md-12">

            <div className="header-actions">

              <button 
              className="header-btn"
              >
                <FaHome />
              </button>

              <button className="header-btn">
                <FaForward />
              </button>

              <button className="header-btn">
                A-
              </button>

              <button className="header-btn">
                A
              </button>

              <button className="header-btn">
                A+
              </button>

              {/* LANGUAGE */}
              <div className="lang-wrapper">

                <button
                  className="header-btn"
                  onClick={() =>
                    setShowLang(!showLang)
                  }
                >
                  <FaGlobe />

                  <span>{selectedLang}</span>

                  <FaChevronDown />
                </button>

                {showLang && (
                  <div className="lang-dropdown">

                    <div
                      onClick={() =>
                        handleLanguage(
                          "en",
                          "EN"
                        )
                      }
                    >
                      English
                    </div>

                    <div
                      onClick={() =>
                        handleLanguage(
                          "hi",
                          "हिंदी"
                        )
                      }
                    >
                      हिंदी
                    </div>

                    <div
                      onClick={() =>
                        handleLanguage(
                          "bn",
                          "বাংলা"
                        )
                      }
                    >
                      বাংলা
                    </div>

                  </div>
                )}

              </div>

            </div>

          </div>

        </div>

      </div>

    </header>
  );
};

export default HeaderTop;