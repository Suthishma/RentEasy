import React from 'react'

const LocationMap = ({ property }) => {
  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-body">

        <h4 className="fw-bold mb-3">
          Location
        </h4>

        <iframe
          width="100%"
          height="350"
          style={{ border: 0, borderRadius: "12px" }}
          loading="lazy"
          src={`https://maps.google.com/maps?q=${property.address}, ${property.location}, ${property.district}&output=embed`}
          title="Location"
        ></iframe>

      </div>
    </div>
  );
};

export default LocationMap;