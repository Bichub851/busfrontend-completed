import React from 'react';
import { FaInstagramSquare, FaWhatsappSquare, FaFacebook } from "react-icons/fa";

function Footer() {
  return (
    <section>
      <footer className="bg-primary text-light pt-5 pb-3">
        <div className="container-fluid">
          <div className="row">
            
            <div className="col-md-4 mb-4">
              <h4 className="fw-bold">BookYourBus</h4>
            </div>

            <div className="col-md-2 mb-4">
              <h6 className="fw-bold">Quick Links</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="text-light text-decoration-none">Home</a></li>
                <li><a href="#" className="text-light text-decoration-none">About Us</a></li>
                <li><a href="#" className="text-light text-decoration-none">Contact</a></li>
              </ul>
            </div>

            <div className="col-md-2 mb-4">
              <h6 className="fw-bold">Support</h6>
              <ul className="list-unstyled">
                <li><a href="#" className="text-light text-decoration-none">FAQs</a></li>
                <li><a href="#" className="text-light text-decoration-none">Privacy Policy</a></li>
                <li><a href="#" className="text-light text-decoration-none">Terms & Conditions</a></li>
              </ul>
            </div>

            <div className="col-md-4 mb-4">
              <h6 className="fw-bold">Follow Us</h6>
              <a href="#" className="text-light me-4 fs-3"><FaInstagramSquare /></a>
              <a href="#" className="text-light me-4 fs-3"><FaWhatsappSquare /></a>
              <a href="#" className="text-light me-4 fs-3"><FaFacebook /></a>
            </div>
          </div>

          <hr className="border-light" />

          <div className="text-center">
            <p className="mb-0">&copy; 2025 BookYourBus. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </section>
  );
}

export default Footer;
