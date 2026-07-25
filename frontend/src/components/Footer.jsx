import React from 'react'

function Footer() {
  return (
    
      <footer className="site-footer">
    <div className="footer-top">
        <div className="footer-grid">

            {/* <!-- Brand column --> */}
            <div className="footer-col footer-brand-col">
                <h3 className="footer-logo">Rent<span>Easy</span> 🏠</h3>
                <p className="footer-about">
                    Find trusted rental properties, connect with verified owners, and manage
                    bookings easily. RentEasy is built to make renting simple for tenants
                    and owners across Kerala.
                </p>
                <div className="footer-socials">
                    <a href="https://www.facebook.com/suthishma.ponnu" aria-label="Facebook">
                        <i className="fab fa-facebook-f"></i>
                    </a>
                    <a href="https://www.instagram.com/suthishma?igsh=amp2NHBlN3ZrM2E3" aria-label="Instagram">
                        <i className="fab fa-instagram"></i>
                    </a>
                    <a href="https://www.linkedin.com/in/suthishma-babu-2001s8/" aria-label="LinkedIn">
                        <i className="fab fa-linkedin-in"></i>
                    </a>
                    <a href="#" aria-label="Twitter">
                        <i className="fab fa-twitter"></i>
                    </a>
                </div>
            </div>

            {/* <!-- Quick Links --> */}
            <div className="footer-col">
                <h5 className="footer-heading">Quick Links</h5>
                <ul className="footer-links">
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Browse Properties</a></li>
                    <li><a href="#">How It Works</a></li>
                    <li><a href="#">About Us</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
            </div>

            {/* <!-- For Tenants / Owners --> */}
            <div className="footer-col">
                <h5 className="footer-heading">For Tenants &amp; Owners</h5>
                <ul className="footer-links">
                    <li><a href="#">Find a Rental</a></li>
                    <li><a href="#">List Your Property</a></li>
                    {/* <li><a href="#">Owner Dashboard</a></li> */}
                    <li><a href="#">Booking Help</a></li>
                    <li><a href="#">Fraud &amp; Safety Tips</a></li>
                </ul>
            </div>

            {/* <!-- Support --> */}
            <div className="footer-col">
                <h5 className="footer-heading">Support</h5>
                <ul className="footer-links">
                    <li><a href="#">Help Center</a></li>
                    <li><a href="#">FAQs</a></li>
                    <li><a href="#">Terms of Service</a></li>
                    <li><a href="#">Privacy Policy</a></li>
                </ul>
            </div>

            {/* <!-- Contact --> */}
            <div className="footer-col">
                <h5 className="footer-heading">Get in Touch</h5>
                <ul className="footer-contact">
                    <li>
                        <i className="fas fa-map-marker-alt"></i>
                        <span>Kochi, Kerala, India</span>
                    </li>
                    <li>
                        <i className="fas fa-envelope"></i>
                        <span>support@renteasy.com</span>
                    </li>
                    <li>
                        <i className="fas fa-phone-alt"></i>
                        <span>+91 98765 43210</span>
                    </li>
                </ul>
            </div>

        </div>
    </div>

    <div className="footer-bottom">
        <p>© 2026 RentEasy. All Rights Reserved.</p>
        <p className="footer-credit">Made with <i className="fas fa-heart"></i> in Kerala</p>
    </div>
</footer>

   
  )
}

export default Footer
