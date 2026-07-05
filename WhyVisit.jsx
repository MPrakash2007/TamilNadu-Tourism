import "./WhyVisit.css";

import {
  FaLandmark,
  FaMapMarkedAlt,
  FaUsers,
  FaUmbrellaBeach,
} from "react-icons/fa";

function WhyVisit() {
  const stats = [
    {
      id: 1,
      icon: <FaLandmark />,
      number: "38+",
      title: "Heritage Sites",
    },
    {
      id: 2,
      icon: <FaMapMarkedAlt />,
      number: "100+",
      title: "Tourist Attractions",
    },
    {
      id: 3,
      icon: <FaUsers />,
      number: "10M+",
      title: "Visitors Every Year",
    },
    {
      id: 4,
      icon: <FaUmbrellaBeach />,
      number: "20+",
      title: "Beautiful Beaches",
    },
  ];

  return (
    <section className="why-visit">
      <div className="container">
        <h2>Why Visit Tamil Nadu?</h2>

        <p className="why-description">
          Tamil Nadu is one of India's most diverse tourist destinations,
          offering magnificent temples, hill stations, beaches, waterfalls,
          wildlife, delicious cuisine and centuries of cultural heritage.
        </p>

        <div className="stats-grid">
          {stats.map((item) => (
            <div className="stat-card" key={item.id}>
              <div className="stat-icon">
                {item.icon}
              </div>

              <h3>{item.number}</h3>

              <p>{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyVisit;