import React from 'react'
import Image from 'next/image'

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container-xl">
        <div className="row align-items-start">

          <div className="col-lg-3 col-md-4 mb-4 mb-lg-0">
            <div className="footer-logo">
              <a href="#">
                <Image src="/images/logo-light.svg" alt="Digitalbank logo" width={120} height={30} />
              </a>
            </div>
            <div className="social-icons">
              <a href="#" aria-label="Facebook">
                <Image src="/images/icon-facebook.svg" alt="Facebook" width={20} height={20} />
              </a>
              <a href="#" aria-label="YouTube">
                <Image src="/images/icon-youtube.svg" alt="YouTube" width={20} height={20} />
              </a>
              <a href="#" aria-label="Twitter">
                <Image src="/images/icon-twitter.svg" alt="Twitter" width={20} height={20} />
              </a>
              <a href="#" aria-label="Pinterest">
                <Image src="/images/icon-pinterest.svg" alt="Pinterest" width={20} height={20} />
              </a>
              <a href="#" aria-label="Instagram">
                <Image src="/images/icon-instagram.svg" alt="Instagram" width={20} height={20} />
              </a>
            </div>
          </div>

          <div className="col-lg-2 col-md-4 col-6 mb-4 mb-lg-0 footer-links">
            <a href="#">About Us</a>
            <a href="#">Contact</a>
            <a href="#">Blog</a>
          </div>

          <div className="col-lg-2 col-md-4 col-6 mb-4 mb-lg-0 footer-links">
            <a href="#">Careers</a>
            <a href="#">Support</a>
            <a href="#">Privacy Policy</a>
          </div>

          <div className="col-lg-5 footer-right">
            <a href="#" className="btn-invite mb-3">Request Invite</a>
            <p className="footer-copy">©️ Digitalbank. All Rights Reserved</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer