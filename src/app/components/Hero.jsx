import React from 'react'
import Image from 'next/image'

function Hero() {
  return (
        <section className="hero">
      <div className="container-xl position-relative w-100">
        <div className="row align-items-center" style={{ minHeight: '560px' }}>

          <div className="col-lg-5 col-12 py-5 py-lg-0">
            <div className="hero-content">
              <h1>Next generation<br />digital banking</h1>
              <p>
                Take your financial life online. Your Digitalbank account will
                be a one-stop-shop for spending, saving, budgeting, investing,
                and much more.
              </p>
              <a href="#" className="btn-invite">Request Invite</a>
            </div>
          </div>

          <div
            className="col-lg-7 d-none d-lg-block position-relative"
            style={{ height: '560px' }}
          >
            <Image
              src="/images/bg-intro-desktop.svg"
              alt=""
              className="hero-bg"
              aria-hidden="true"
              width={800}
              height={560}
            />
            <Image
              src="/images/image-mockups.png"
              alt="Digitalbank app mockups"
              className="hero-mockups"
              width={600}
              height={700}
            />
          </div>

          <div
            className="col-12 d-lg-none order-first position-relative overflow-hidden"
            style={{ height: '300px' }}
          >
            <Image
              src="/images/bg-intro-mobile.svg"
              alt=""
              aria-hidden="true"
              width={400}
              height={300}
              style={{
                position: 'absolute',
                top: '-60px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '100%',
                maxWidth: '480px',
                zIndex: 0
              }}
            />
            <Image
              src="/images/image-mockups.png"
              alt="Digitalbank app mockups"
              width={600}
              height={700}
              style={{
                position: 'absolute',
                bottom: '-20px',
                left: '50%',
                transform: 'translateX(-50%)',
                width: '280px',
                zIndex: 2
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero