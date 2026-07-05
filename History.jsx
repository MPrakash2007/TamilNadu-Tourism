import "./History.css";

import {
  FaLandmark,
  FaCrown,
  FaGopuram,
  FaGlobeAsia,
} from "react-icons/fa";

function History() {
  const history = [
    {
      id: 1,
      icon: <FaLandmark />,
      title: "Ancient Civilization",
      description:
        "Tamil Nadu is one of the world's oldest civilizations with a history spanning more than 2,000 years and the birthplace of the Tamil language.",
    },
    {
      id: 2,
      icon: <FaCrown />,
      title: "Great Dynasties",
      description:
        "The Chola, Chera and Pandya kingdoms ruled Tamil Nadu and made it a center for trade, literature, art and architecture.",
    },
    {
      id: 3,
      icon: <FaGopuram />,
      title: "Temple Heritage",
      description:
        "Tamil Nadu is home to magnificent temples like Meenakshi Temple, Brihadeeswarar Temple and Ramanathaswamy Temple.",
    },
    {
      id: 4,
      icon: <FaGlobeAsia />,
      title: "Modern Tamil Nadu",
      description:
        "Today Tamil Nadu is one of India's leading states in education, technology, industry and tourism while preserving its rich traditions.",
    },
  ];

  return (
    <section className="history">

      <div className="history-container">

        <h2>History of Tamil Nadu</h2>

        <p className="history-subtitle">
          Explore the remarkable journey of Tamil Nadu from one of the world's
          oldest civilizations to a modern cultural and economic powerhouse.
        </p>

        <div className="history-grid">

          {history.map((item) => (
            <div className="history-card" key={item.id}>

              <div className="history-icon">
                {item.icon}
              </div>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default History;