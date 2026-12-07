import { useParams, Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize,
  ArrowLeft,
  CheckCircle
} from "lucide-react";

import properties from "../data/properties.json";

function PropertyDetails() {
  const { id } = useParams();

  const property = properties.find(
    (item) => item.id === Number(id)
  );

  if (!property) {
    return (
      <div className="empty-state">
        <h2>Property Not Found</h2>

        <Link to="/properties" className="primary-btn">
          Back to Properties
        </Link>
      </div>
    );
  }

  return (
    <main className="container section">

      <Link to="/properties" className="back-link">
        <ArrowLeft size={18} />
        Back to Properties
      </Link>

      <div className="details-layout">

        <img
          className="details-image"
          src={property.image}
          alt={property.title}
        />

        <div className="details-info">

          <p className="eyebrow">{property.type}</p>

          <h1>{property.title}</h1>

          <p className="location">
            <MapPin size={18} />
            {property.location}
          </p>

          <h2 className="price">
            ₹{property.price.toLocaleString("en-IN")}
            {property.status === "Rent" && "/month"}
          </h2>

          <div className="property-features">

            <span>
              <BedDouble />
              {property.bedrooms} Bedrooms
            </span>

            <span>
              <Bath />
              {property.bathrooms} Bathrooms
            </span>

            <span>
              <Maximize />
              {property.area} sqft
            </span>

          </div>

          <h3>Property Description</h3>

          <p>{property.description}</p>

          <h3>Sample Amenities</h3>

          <div className="amenities">

            {[
              "Car Parking",
              "Water Supply",
              "Power Backup",
              "Security"
            ].map((item) => (
              <span key={item}>
                <CheckCircle size={18} />
                {item}
              </span>
            ))}

          </div>

          <Link
            to={`/contact?property=${encodeURIComponent(property.title)}`}
            className="primary-btn"
          >
            Enquire Now
          </Link>

        </div>

      </div>

    </main>
  );
}

export default PropertyDetails;