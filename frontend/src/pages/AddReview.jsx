import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const AddReview = () => {


    const getCSRF = async () => {
    const res = await axios.get(
        "http://127.0.0.1:8001/api/csrf/",
        {
            withCredentials: true,
        }
    );

    return res.data.csrfToken;
};



    const { propertyId } = useParams();
    const navigate = useNavigate();

    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState("");

    const submitReview = async (e) => {
        e.preventDefault();

        try {
            const csrf = await getCSRF();
            await axios.post(
                `http://127.0.0.1:8001/api/properties/${propertyId}/review/`,
                {
                    rating,
                    comment
                },
                {
                    withCredentials: true,
                    headers: {
                    "X-CSRFToken": csrf,
                },
                }
            );

            alert("Review submitted successfully!");
            navigate("/tenant-dashboard");

        } catch (err) {
            console.log(err.response);
            
            alert(
                err.response?.data?.message ||
                "Failed to submit review"
            );
        }
    };

    return (
        <div className="container mt-5">
            <div className="card p-4">
                <h3>Add Review</h3>

                <form onSubmit={submitReview}>
                    <div className="mb-3">
                        <label>Rating</label>
                        <select
                            className="form-select"
                            value={rating}
                            onChange={(e) => setRating(e.target.value)}
                        >
                            <option value="5">★★★★★</option>
                            <option value="4">★★★★☆</option>
                            <option value="3">★★★☆☆</option>
                            <option value="2">★★☆☆☆</option>
                            <option value="1">★☆☆☆☆</option>
                        </select>
                    </div>

                    <div className="mb-3">
                        <label>Review</label>
                        <textarea
                            className="form-control"
                            rows="4"
                            value={comment}
                            onChange={(e) => setComment(e.target.value)}
                            required
                        />
                    </div>

                    <button className="btn btn-success">
                        Submit Review
                    </button>
                </form>
            </div>
        </div>
    );
};

export default AddReview;