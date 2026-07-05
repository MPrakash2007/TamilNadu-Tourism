import Layout from "../components/Layout/Layout";
import Gallery from "../components/Gallery/Gallery";

import gallery from "../data/gallery";

import "../styles/gallery.css";

function GalleryPage() {
  return (
    <Layout>

      <section className="gallery-page">

        <div className="page-header">
          <h1>Gallery</h1>
          <p>Beautiful moments of Tamil Nadu</p>
        </div>

        <Gallery images={gallery} />

      </section>

    </Layout>
  );
}

export default GalleryPage;