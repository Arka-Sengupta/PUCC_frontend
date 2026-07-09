import { FiFileText, FiDollarSign, FiCheckCircle, FiAlertTriangle } from "react-icons/fi";
import "../../assets/styles/card.css";
import React from 'react';

type CardData = {
  title: string;
  count: number;
  icon: React.ReactNode;
  colorClass: string;
};

const data: CardData[] = [
  {
    title: "Certificates Issued",
    count: 175598153,
    icon: <FiFileText />,
    colorClass: "icon-blue",
  },
  {
    title: "Revenue Collected",
    count: 494260820,
    icon: <FiDollarSign />,
    colorClass: "icon-green",
  },
  {
    title: "PUC Center Registered",
    count: 37762,
    icon: <FiCheckCircle />,
    colorClass: "icon-purple",
  },
  {
    title: "PUC Defaulter",
    count: 0,
    icon: <FiAlertTriangle />,
    colorClass: "icon-orange",
  },
];

const PuccStatisticsCards = () => {
  return (
    <div className="container mt-4">
      <div className="row g-4 justify-content-center">
        {data.map((item) => (
          <div className="col-xl-3 col-lg-3 col-md-6 col-sm-12" key={item.title}>
            <div className="modern-card">
              <div className="modern-card-body">
                <div className="card-header-flex">
                  <h6 className="modern-card-title">{item.title}</h6>
                  <div className={`card-icon-wrapper ${item.colorClass}`}>
                    {item.icon}
                  </div>
                </div>
                <h2 className="modern-card-count">{item.count.toLocaleString()}</h2>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PuccStatisticsCards;