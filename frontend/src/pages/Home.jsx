import { useEffect,useState } from "react";
import '../index.css'
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const words = ["perfect","dream","ideal","next"];

function Home() {
   const { user } = useAuth();
    const navigate = useNavigate();

    useEffect(() => {
        if (user?.role === "admin") {
            navigate("/admin/dashboard", { replace: true });
        }
    }, [user, navigate]);

 useEffect(() => {
    const reveals = document.querySelectorAll(".reveal");

    const handleScroll = () => {
        reveals.forEach((section) => {
            const top = section.getBoundingClientRect().top;
            const screenHeight = window.innerHeight;

            if (top < screenHeight - 100) {
                section.classList.add("active");
            }
        });
    };

    window.addEventListener("scroll", handleScroll);

    handleScroll();

    return () => {
        window.removeEventListener("scroll", handleScroll);
    };
}, []);




const [count, setCount] = useState(0);

useEffect(() => {

    let current = 0;

    const timer = setInterval(() => {

        current += 5;

        setCount(current);

        if(current >= 500){
            clearInterval(timer);
        }

    },20);

    return ()=>clearInterval(timer);

},[]);





const [wordIndex,setWordIndex] = useState(0);

useEffect(()=>{

    const timer = setInterval(()=>{

        setWordIndex((prev)=>(prev+1)%words.length);

    },2000);

    return ()=>clearInterval(timer);

},[]);











  return (
    <div className="home-apge">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="container-fluid custom-container">
          <div className="content">
            <div className="row align-items-start">

              <div className="col-lg-6">
                <h1 className="title fw-bolder">
                Find your <span>{words[wordIndex]}</span> home                </h1>

                <p className="para mt-4 lh-lg">
                  Discover verified properties across Kerala — from cosy
                  <br />
                  studios in Kochi to beachfront villas in Kovalam.
                  <br />
                  Browse, book, and move in, all in one place.
                </p>

                <button className="btn started">
                  Explore Now
                </button>
              </div>

              <div className="col-lg-6 text-center image-container">

                <div className="box">
                  <h3> <span>{count}</span>+ verified properties</h3>
                </div>

                <div className="circle-container">

                  <div className="circle-row">
                    <img src="/assets/house.png" className="circle-shape" alt="" />
                    <img src="/assets/house.png" className="circle-shape" alt="" />
                  </div>

                  <div className="circle-row middle">
                    <img src="/assets/house9.png" className="circle-shape" alt="" />
                    <img src="/assets/house4.png" className="circle-shape" alt="" />
                    <img src="/assets/house5.png" className="circle-shape" alt="" />
                  </div>

                  <div className="circle-row">
                    <img src="/assets/house6.png" className="circle-shape" alt="" />
                    <img src="/assets/house7.png" className="circle-shape" alt="" />
                  </div>

                </div>

              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="property-marquee-section py-5">
        <div className="container text-center mb-4">
          <h2 className="fw-bold">Featured Properties</h2>
          <p>Explore beautiful homes across Kerala.</p>
        </div>

        <div className="marquee">
          <div className="marquee-track">

            <img src="/assets/house1.jpg" alt="" />
            <img src="/assets/house2.jpg" alt="" />
            <img src="/assets/house3.jpg" alt="" />
            <img src="/assets/house4.png" alt="" />
            <img src="/assets/house5.png" alt="" />
            <img src="/assets/house6.png" alt="" />

            {/* Duplicate Images */}
            <img src="/assets/house1.jpg" alt="" />
            <img src="/assets/house2.jpg" alt="" />
            <img src="/assets/house3.jpg" alt="" />
            <img src="/assets/house4.png" alt="" />
            <img src="/assets/house5.png" alt="" />
            <img src="/assets/house6.png" alt="" />

          </div>
        </div>
      </section>

      {/* Statistics */}
      <section className="stats-section py-5">
        <div className="container">
          <div className="row text-center">

            <div className="col-md-3">
              <h2 className="counter">500+</h2>
              <p>Properties Listed</p>
            </div>

            <div className="col-md-3">
              <h2 className="counter">1000+</h2>
              <p>Happy Tenants</p>
            </div>

            <div className="col-md-3">
              <h2 className="counter">50+</h2>
              <p>Property Owners</p>
            </div>

            <div className="col-md-3">
              <h2 className="counter">14</h2>
              <p>Districts Covered</p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      {/* Features */}
<section className="homepage-features reveal">
    <div className="container">

        <div className="homepage-features-heading text-center">
            <h2 className="fw-bold">Explore Features</h2>

            <p>
                Discover the powerful features available in RentEasy
                for tenants, owners, and admins.
            </p>
        </div>

        <div className="row justify-content-center g-4 mt-4">

            <div className="col-12 col-md-6 col-lg-3">

                <div className="homepage-feature-card">

                    <div className="homepage-feature-icon">
                        🏠
                    </div>

                    <h4>Browse Properties</h4>

                    <p>
                        Explore verified rental properties across different
                        districts with smart search options.
                    </p>

                    <button className="homepage-feature-btn">
                        Explore
                    </button>

                </div>

            </div>

            <div className="col-12 col-md-6 col-lg-3">

                <div className="homepage-feature-card">

                    <div className="homepage-feature-icon">
                        📅
                    </div>

                    <h4>Booking System</h4>

                    <p>
                        Easily book rental properties online with smooth
                        booking and confirmation flow.
                    </p>

                    <button className="homepage-feature-btn">
                        Explore
                    </button>

                </div>

            </div>

            <div className="col-12 col-md-6 col-lg-3">

                <div className="homepage-feature-card">

                    <div className="homepage-feature-icon">
                        🔍
                    </div>

                    <h4>Smart Search</h4>

                    <p>
                        Quickly find apartments, villas, studios, and houses
                        based on your budget and location.
                    </p>

                    <button className="homepage-feature-btn">
                        Explore
                    </button>

                </div>

            </div>

        </div>

    </div>
</section>

      {/* Why Choose */}
      <section className="why-us py-5">
        <div className="container">

          <h2 className="text-center fw-bold mb-5">
            Why Choose RentEasy?
          </h2>

          <div className="row">

            <div className="col-md-4 text-center">
              <i className="fas fa-shield-alt fs-1"></i>
              <h4 className="mt-3 choose-head">Verified Properties</h4>
              <p>Every listing is reviewed and verified.</p>
            </div>

            <div className="col-md-4 text-center">
              <i className="fas fa-bolt fs-1"></i>
              <h4 className="mt-3 choose-head">Fast Booking</h4>
              <p>Book your next home in minutes.</p>
            </div>

            <div className="col-md-4 text-center">
              <i className="fas fa-headset fs-1"></i>
              <h4 className="mt-3 choose-head">24/7 Support</h4>
              <p>We're here whenever you need help.</p>
            </div>

          </div>

        </div>
      </section>
    </div>
  );
}

export default Home;