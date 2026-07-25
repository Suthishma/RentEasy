import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

import { getPropertyDetails } from "../api/propertyApi";
import { createBooking } from "../api/bookingApi";


import Gallery from "../components/PropertyGallery";
import PropertyInfo from "../components/PropertyInfo";
import PropertyTabs from "../components/PropertyTabs";
import BookingCard from "../components/BookingCard";
import BookingModal from "../components/BookingModal";
import SuccessModal from "../components/SuccessModal";
import LocationMap from "../components/LocationMap";

import { addToWishlist,removeFromWishlist } from "../api/wishlistApi";
import { useAuth } from "../context/AuthContext";




const PropertyDetails = () => {

    const [property, setProperty] = useState(null);
    const [showBookingModal, setShowBookingModal] = useState(false);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const { user } = useAuth();
    const navigate = useNavigate();

    const [canReview, setCanReview] = useState(false);
    const [showReviewModal, setShowReviewModal] = useState(false);


    const { id } = useParams();

        useEffect(() => {
            loadProperty();
            
        }, [id]);


    useEffect(() => {
    const fetchPermission = async () => {
        try {
        const res = await API.get(
            `/api/properties/${id}/can-review/`
        );
        setCanReview(res.data.can_review);
        } catch (err) {
        console.log(err);
        }
    };

    fetchPermission();
    }, [id]);



    

       
   

    

    const loadProperty = async () => {
        try {
            const response = await getPropertyDetails(id);
            setProperty(response.data);
        } catch (error) {
            console.log(error);
        }
    };



    const handleBooking = async (bookingData) => {
        try {
            const res = await createBooking(id, bookingData);

            if (res.data.success) {
                setShowBookingModal(false);
                setShowSuccessModal(true);

                // optional auto redirect after 2 sec
                setTimeout(() => {
                    navigate("/tenant-dashboard");
                }, 1500);
            }

        } catch (error) {
             alert(error.response?.data?.message || "Booking failed");
            }
    };



const handleWishlist = async () => {

    try {

        if (property.is_in_wishlist) {

            await removeFromWishlist(property.id);

            setProperty({
                ...property,
                is_in_wishlist: false,
            });

            alert("Removed from wishlist");

        } else {

            await addToWishlist(property.id);

            setProperty({
                ...property,
                is_in_wishlist: true,
            });

            alert("Added to wishlist");

        }

    } catch (err) {

        console.log(err);

        if (err.response?.status === 401) {
            window.location.href =
                `/login/?next=${encodeURIComponent(window.location.pathname)}`;
            return;
        }

        alert("Something went wrong.");

    }

};



console.log("PropertyDetails user:", user);



    if (!property) {
    return (
        <div className="container py-5">
            <h3>Loading...</h3>
        </div>
    );
}

    return (
        <div className="container py-5">

    <div className="row g-4">

        <div className="col-lg-8">

    <Gallery property={property} />
    <PropertyInfo property={property} />
    <PropertyTabs property={property}  />

</div>

        <div className="col-lg-4">
            <BookingCard 
            property={property} 
            user={user}
            onBook={() => setShowBookingModal(true)}
            onWishlist={handleWishlist}
            
            
            />

        </div>

    </div>
    <LocationMap property={property} />
    <BookingModal
        show={showBookingModal}
        onClose={() => setShowBookingModal(false)}
        onSubmit={handleBooking}
        property={property}
        user={user}
    />


<SuccessModal
    show={showSuccessModal}
    onClose={() => setShowSuccessModal(false)}
/>

</div>
    );
};

export default PropertyDetails;