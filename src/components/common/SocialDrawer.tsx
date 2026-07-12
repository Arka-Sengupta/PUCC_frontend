import { useState, useRef, useEffect } from "react";
import { motion } from "motion/react";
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
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const socialLinks: SocialLink[] = [
    { id: "1", name: "Twitter", url: "#", icon: FaXTwitter },
    { id: "2", name: "YouTube", url: "#", icon: FaYoutube },
    { id: "3", name: "Instagram", url: "#", icon: FaInstagram },
    { id: "4", name: "Facebook", url: "#", icon: FaFacebook },
    { id: "5", name: "Whatsapp", url: "#", icon: FaWhatsapp },
    { id: "6", name: "Email", url: "mailto:#", icon: MdEmail },
    { id: "7", name: "Phone", url: "tel:+91#", icon: FaPhone }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (drawerRef.current && !drawerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const toggleDrawer = () => setIsOpen(!isOpen);

  return (
    <div ref={drawerRef} className="social-drawer-wrapper">
      <motion.div
        className="social-drawer-container"
        initial={false}
        animate={{ x: isOpen ? 0 : -170 }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
      >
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
      </motion.div>

      <motion.button 
        className="social-drawer-bubble" 
        onClick={toggleDrawer} 
        aria-label="Toggle Contact Drawer"
        initial={false}
        animate={{ 
          x: isOpen ? 185 : 0, 
          borderRadius: isOpen ? "50%" : "0% 50% 50% 0%"
        }}
        transition={{ type: "spring", stiffness: 350, damping: 30 }}
      >
        <FaPhone className="bubble-icon" title="contact us" />
      </motion.button>
    </div>
  );
};

export default SocialDrawer;