import "../../assets/styles/important-links.css";

import vahan from "../../assets/images/vahan-logo-WB.png";
import sarathi from "../../assets/images/sarathi-logo-WB.png";
import echallan from "../../assets/images/e_challan.png";
import irad from "../../assets/images/irda.jpg";
import indgov from "../../assets/images/indiaGovIn_logo.png";
import morth from "../../assets/images/morth_logo.png";

type LinkData = {
  img: string;
  url: string;
  title: string;
};

const links: LinkData[] = [
  {
    img: vahan,
    url: "https://parivahan.gov.in",
    title: "Vahan",
  },
  {
    img: sarathi,
    url: "https://parivahan.gov.in",
    title: "Sarathi",
  },
  {
    img: echallan,
    url: "https://echallan.parivahan.gov.in",
    title: "E-Challan",
  },
  {
    img: irad,
    url: "https://irad.parivahan.gov.in",
    title: "iRAD",
  },
  {
    img: indgov,
    url: "https://www.india.gov.in",
    title: "India Gov",
  },
  {
    img: morth,
    url: "https://morth.nic.in",
    title: "MORTH",
  },
];

const ImportantLinks = () => {
  return (
    <section className="important-links-section">

      <h2 className="important-title">
        Important Links
      </h2>

      <div className="marquee">

        <div className="marquee-content">

          {/* ORIGINAL */}
          {links.map((item, index) => (
            <a
              key={index}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
            >
              <img
                src={item.img}
                alt={item.title}
              />
            </a>
          ))}

          {/* DUPLICATE FOR SMOOTH LOOP */}
          {links.map((item, index) => (
            <a
              key={`duplicate-${index}`}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="link-card"
            >
              <img
                src={item.img}
                alt={item.title}
              />
            </a>
          ))}

        </div>

      </div>

    </section>
  );
};

export default ImportantLinks;