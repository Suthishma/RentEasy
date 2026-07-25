import { useState, useEffect } from "react";
const BASE_URL = "http://127.0.0.1:8001";

const Gallery = ({ property }) => {
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (property?.image) {
      setMainImage(property.image);
    }
  }, [property]);

  if (!property) return null;

  return (
    <>
      {/* MAIN IMAGE */}
      {mainImage ? (
        <img
          id="mainImage"
          className="gallery-main"
          src={`${BASE_URL}${mainImage}`}
          alt="Property"
        />
      ) : (
        <p>No image found</p>
      )}

      {/* THUMBNAILS */}
      <div className="gallery-thumbs">

        {property.image && (
          <img
            src={`${BASE_URL}${property.image}`}
            className={`gallery-thumb ${
              mainImage === property.image ? "active" : ""
            }`}
            alt="Main"
            onClick={() => setMainImage(property.image)}
          />
        )}

        {property.images &&
          property.images.map((image) => (
            <img
              key={image.id}
              src={`${BASE_URL}${image.image}`}
              className={`gallery-thumb ${
                mainImage === image.image ? "active" : ""
              }`}
              alt="Gallery"
              onClick={() => setMainImage(image.image)}
            />
          ))}

      </div>
    </>
  );
};

export default Gallery;