import "../../assets/styles/footer.css";

import nicLogo from "../../assets/images/nic-logo.png";

const Footer = () => {
  const handleDragStart = (e: React.DragEvent<HTMLImageElement>) => {
    e.preventDefault();
  };
  return (
    <footer className="pucc-footer">

      <div className="container">

        <div className="row align-items-center">

          <div className="col-md-4 footer-left">

            <img
              src={nicLogo}
              alt="NIC Logo"
              className="footer-logo disable-image-options"
              onDragStart={handleDragStart}
            />

          </div>

          <div className="col-md-4 footer-center">

            Powered by National Informatics Centre

          </div>

          <div className="col-md-4 footer-right">

            Version 2.7.8

          </div>

        </div>

      </div>

    </footer>
  );
};

export default Footer;