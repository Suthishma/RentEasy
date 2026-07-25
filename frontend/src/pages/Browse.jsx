import { useEffect, useState } from "react";
import { Link } from "react-router-dom"
import '../index.css'



function Browse() {

    const [properties, setProperties] = useState([]);

    const [search, setSearch] = useState("");
    const [type, setType] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    useEffect(() => {
        fetchProperties();
    }, []);

    const fetchProperties = async () => {

        let url = "http://127.0.0.1:8001/api/properties/";

        const params = new URLSearchParams();

        if (search) {
            params.append("search", search);
        }

        if (type) {
            params.append("type", type);
        }

        if (maxPrice) {
            params.append("max_price", maxPrice);
        }

        if (params.toString()) {
            url += "?" + params.toString();
        }

        try {

            const response = await fetch(url);
            const data = await response.json();

            setProperties(data);

        } catch (error) {
            console.log(error);
        }

    };

    const handleSubmit = (e) => {

        e.preventDefault();
        fetchProperties();

    };

    const clearFilters = () => {

        setSearch("");
        setType("");
        setMaxPrice("");

        fetch("http://127.0.0.1:8001/api/properties/")
            .then((res) => res.json())
            .then((data) => setProperties(data));

    };

    return (
        <div className="browse-page">

            <form onSubmit={handleSubmit}>

                <section className="browse-section">

                    <div className="container-fluid">

                        <div className="row">

                            <div className="col-12 browse-content">

                                <div className="heading">
                                    <h2 className="fw-bolder fs-1">
                                        Browse Properties
                                    </h2>

                                    <p>
                                        Discover verified rentals across all districts of Kerala
                                    </p>
                                </div>

                                <div className="search-content">

                                    <div className="search-box d-flex">

                                        <div className="first-box d-flex flex-column">

                                            <h6>SEARCH</h6>

                                            <input
                                                type="search"
                                                className="search-bar mt-3"
                                                placeholder="City, area, or property name..."
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                            />

                                        </div>

                                        <div className="first-box type-box">

                                            <h6>TYPE</h6>

                                            <select
                                                className="mt-3"
                                                value={type}
                                                onChange={(e) => setType(e.target.value)}
                                            >

                                                <option value="">All Types</option>
                                                <option value="Apartment">Apartment</option>
                                                <option value="House">House</option>
                                                <option value="Studio">Studio</option>
                                                <option value="Villa">Villa</option>
                                                <option value="Cottage">Cottage</option>

                                            </select>

                                        </div>

                                        <div className="first-box type-box">

                                            <h6>MAX RENT</h6>

                                            <select
                                                className="mt-3"
                                                value={maxPrice}
                                                onChange={(e) => setMaxPrice(e.target.value)}
                                            >

                                                <option value="">Any Price</option>
                                                <option value="10000">Under 10k</option>
                                                <option value="20000">Under 20k</option>
                                                <option value="30000">Under 30k</option>
                                                <option value="60000">Under 60k</option>

                                            </select>

                                        </div>

                                        <div className="first-box type-box">

                                            <button
                                                className="btn border-0 search-btn"
                                                type="submit"
                                            >
                                                Search
                                            </button>

                                            <button
                                                type="button"
                                                className="btn clear-btn"
                                                onClick={clearFilters}
                                            >
                                                Clear
                                            </button>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </section>

            </form>

            <section className="mt-4 card-section browse-property">

                <div className="container custom-container-card">

                    <div className="row">

                        {properties.length > 0 ? (

                            properties.map((property) => (

                                <div
                                    className="col-md-4 mb-4 property-card"
                                    key={property.id}
                                >

                                    <div className="card custom-card h-100">

                                        {property.image && (

                                            <img
                                                src={`http://127.0.0.1:8001${property.image}`}
                                                className="card-img-top"
                                                alt={property.title}
                                            />

                                        )}

                                        <div className="card-body">

                                            <div className="title">
                                                <h5 className="fw-bolder">
                                                    {property.title}
                                                </h5>
                                            </div>

                                            <div className="place">
                                                <p>📍 {property.location}</p>
                                            </div>

                                            <div className="review-summary text-warning mb-2">

                                                {property.review_count > 0 ? (

                                                    <>
                                                        ⭐ {Number(property.avg_rating).toFixed(1)}
                                                        {" "}
                                                        ({property.review_count} review{property.review_count > 1 ? "s" : ""})
                                                    </>

                                                ) : (

                                                    <>No reviews yet</>

                                                )}

                                            </div>

                                            <div className="desc">

                                                <p>

                                                    {property.description
                                                        .split(" ")
                                                        .slice(0, 8)
                                                        .join(" ")}...

                                                </p>

                                            </div>

                                            <div className="details-div">

                                                <span className="details">

                                                    🏠 {property.property_type}

                                                </span>

                                            </div>

                                            <div className="price-desc d-flex justify-content-between align-items-center">

                                                <div className="price">

                                                    ₹{property.price}/mo

                                                </div>

                                                <Link to={`/property/${property.id}`} className="btn started">

                                                    View Details

                                                </Link>

                                            </div>

                                        </div>

                                    </div>

                                </div>

                            ))

                        ) : (

                            <div className="text-center">

                                <h4>No properties available.</h4>

                            </div>

                        )}

                    </div>

                </div>

            </section>

        </div>
    );
}

export default Browse;