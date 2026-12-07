import { Link } from "react-router-dom";
import {
  MapPin,
  BedDouble,
  Bath,
  Maximize
} from "lucide-react";

function PropertyCard({ property }) {
  return (
    <article className="property-card">

      <div className="property-image">
        <img
          src={property.image}
          alt={property.title}
          loading="lazy"
        />

        <span className="property-badge">
          For {property.status === "Buy" ? "Sale" : "Rent"}
        </span>
      </div>

      <div className="property-content">

        <p className="property-type">
          {property.type}
        </p>

        <h3>{property.title}</h3>

        <p className="location">
          <MapPin size={16} />
          {property.location}
        </p>

        <div className="property-features">

          <span>
            <BedDouble size={18} />
            {property.bedrooms} Beds
          </span>

          <span>
            <Bath size={18} />
            {property.bathrooms} Baths
          </span>

          <span>
            <Maximize size={18} />
            {property.area} sqft
          </span>

        </div>

        <div className="property-bottom">

          <h3 className="price">
            ₹{property.price.toLocaleString("en-IN")}
            {property.status === "Rent" && "/mo"}
          </h3>

          <Link
            to={`/properties/${property.id}`}
            className="details-btn"
          >
            View Details
          </Link>

        </div>
      </div>
    </article>
  );
}

export default PropertyCard;