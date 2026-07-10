import "../../assets/styles/card.css";

type CardData = {
  title: string;
  count: number;
};

const data: CardData[] = [
  {
    title: "Certificates Issued",
    count: 175598153,
  },

  {
    title: "Revenue Collected",
    count: 494260820,
  },

  {
    title: "PUC Center Registered",
    count: 37762,
  },

  {
    title: "PUC Defaulter",
    count: 0,
  },
];

const PuccStatisticsCards = () => {
  return (
    <div className="container mt-4">

      <div className="row g-4 justify-content-center">

        {data.map((item) => (

          <div
            className="col-xl-3 col-lg-3 col-md-6 col-sm-12"
            key={item.title}
          >

            <div className="modern-card">

              {/* glossy   top */}
              <div className="gloss-top"></div>

              <div className="modern-card-body">

                <div className="title-wrap">

                  <h6 className="modern-card-title">
                    {item.title}
                  </h6>

                  <div className="divider"></div>

                </div>

                <h2 className="modern-card-count">

                  {item.count.toLocaleString()}

                </h2>

              </div>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
};

export default PuccStatisticsCards;