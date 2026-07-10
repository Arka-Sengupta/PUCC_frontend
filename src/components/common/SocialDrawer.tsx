import "../../assets/styles/SocialDrawer.css";
import type { IconType } from "react-icons/lib";
import {
  FaXTwitter,
  FaYoutube,
  FaInstagram,
  FaFacebook,
  FaWhatsapp,
  FaPhone
} from "react-icons/fa6";

import { MdEmail } from "react-icons/md";

interface SocialLink {
  id: string;
  name: string;
  url: string;
  icon: IconType;
}

const SocialDrawer: React.FC = () => {
  const socialLinks: SocialLink[] = [
    { id: "1", name: "Twitter", url: "#", icon: FaXTwitter },
    { id: "2", name: "YouTube", url: "#", icon: FaYoutube },
    { id: "3", name: "Instagram", url: "#", icon: FaInstagram },
    { id: "4", name: "Facebook", url: "#", icon: FaFacebook },
    {id:"5",name:"Whatsapp",url:"#",icon:FaWhatsapp},
    {id:"6",name:"Email",url:"mailto:#",icon:MdEmail},
    {id:"7",name:"Phone",url:"tel:+91#",icon:FaPhone}
  ];

  return (
  <div className="social-drawer-container">
    <div className="drawer-tab">
      <span>CONTACT US</span>
    </div>

    <ul className="social-drawer-list">
      {socialLinks.map((link) => {
        const Icon = link.icon;

        return (
          <li key={link.id} className="social-drawer-item">
            <a
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-drawer-link"
            >
              <span className="social-icon">
                <Icon />
              </span>
              <span className="social-name">{link.name}</span>
            </a>
          </li>
        );
      })}
    </ul>
  </div>
);
};

export default SocialDrawer;