import { useSearchParams } from "react-router-dom";
import PropertyCard from "../components/PropertyCard";
import properties from "../data/properties.json";

function Properties() {
  const [params, setParams] = useSearchParams();

  const location = params.get("location") || "";
  const type = params.get("type") || "";
  const status = params.get("status") || "";
  const budget = params.get("budget") || "";

  function updateFilter(name, value) {
    const next = new URLSearchParams(params);

    if (value) {
      next.set(name, value);
    } else {
      next.delete(name);
    }

    setParams(next);
  }

  const filteredProperties = properties.filter((property) => {

    const matchesLocation = property.location
      .toLowerCase()
      .includes(location.toLowerCase());

    const matchesType =
      type === "" || property.type === type;

    const matchesStatus =
      status === "" || property.status === status;

    const matchesBudget =
      budget === "" || property.price <= Number(budget);

    return (
      matchesLocation &&
      matchesType &&
      matchesStatus &&
      matchesBudget
    );
  });

  return (
    <main>

      <section className="properties-banner">
        <div className="properties-banner-content">
          <p className="properties-banner-eyebrow">CURATED HOMES &amp; SPACES</p>
          <h1>Explore Properties</h1>
          <p>Find a home that fits the way you live.</p>
        </div>
      </section>

      <section className="container section">

        <div className="filter-box">

          <div className="form-group">
            <label htmlFor="city">Location</label>
            <input
              id="city"
              type="text"
              placeholder="Search city"
              value={location}
              onChange={(e) =>
                updateFilter("location", e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="propertyType">Property Type</label>

            <select
              id="propertyType"
              value={type}
              onChange={(e) =>
                updateFilter("type", e.target.value)
              }
            >
              <option value="">All Types</option>
              <option value="Villa">Villa</option>
              <option value="Apartment">Apartment</option>
              <option value="House">House</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="propertyStatus">Buy or Rent</label>

            <select
              id="propertyStatus"
              value={status}
              onChange={(e) =>
                updateFilter("status", e.target.value)
              }
            >
              <option value="">All</option>
              <option value="Buy">Buy</option>
              <option value="Rent">Rent</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="budget">Maximum Budget (₹)</label>

            <input
              id="budget"
              type="number"
              min="0"
              placeholder="Enter amount"
              value={budget}
              onChange={(e) =>
                updateFilter("budget", e.target.value)
              }
            />
          </div>

          <button
            className="primary-btn"
            onClick={() => setParams({})}
          >
            Reset
          </button>

        </div>

        <p className="results-count">
          {filteredProperties.length} Properties Found
        </p>

        <p className="demo-note">
          Sample listings for demonstration purposes only.
          Rental prices are monthly.
        </p>

        {filteredProperties.length > 0 ? (

          <div className="property-grid">

            {filteredProperties.map((property) => (
              <PropertyCard
                key={property.id}
                property={property}
              />
            ))}

          </div>

        ) : (

          <div className="empty-state">
            <h2>No Properties Found</h2>
            <p>Try changing your search filters.</p>

            <button
              className="primary-btn"
              onClick={() => setParams({})}
            >
              Clear Filters
            </button>
          </div>

        )}

      </section>

    </main>
  );
}

export default Properties;