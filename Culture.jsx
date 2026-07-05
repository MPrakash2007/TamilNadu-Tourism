import { useState } from "react";

import Layout from "../components/Layout/Layout";
import Culture from "../components/Culture/Culture";

import cultures from "../data/culture";

import "../styles/culture.css";

function CulturePage() {

  const [searchTerm, setSearchTerm] = useState("");

  const filteredCultures = cultures.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Layout>

      <section className="culture-page">

        {/* Header */}
        <div className="page-header">

          <h1>Culture of Tamil Nadu</h1>

          <p>
            Discover the rich traditions, art, music, and heritage of Tamil Nadu.
          </p>

        </div>

        {/* Search */}
        <div className="culture-search">

          <input
            type="text"
            placeholder="Search culture..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

        </div>

        {/* Search Info */}
        <div className="search-info">

          <p>
            Showing {filteredCultures.length} of {cultures.length} culture items
          </p>

          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => setSearchTerm("")}
            >
              Clear Search
            </button>
          )}

        </div>

        {/* Grid */}
        <Culture cultures={filteredCultures} />

      </section>

    </Layout>
  );
}

export default CulturePage;