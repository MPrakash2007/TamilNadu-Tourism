import "./Gallery.css";
import GalleryCard from "../GalleryCard/GalleryCard";

function Gallery({ images }) {
  return (
    <div className="gallery-grid">

      {images.map((item) => (
        <GalleryCard
          key={item.id}
          image={item.image}
          title={item.title}
          description={item.description}
        />
      ))}

    </div>
  );
}

export default Gallery;