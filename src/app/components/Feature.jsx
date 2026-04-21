import React from 'react'
import Image from 'next/image'

function Feature() {
  return (
    <section className="features">
      <div className="container-xl">
        <div className="features-intro">
          <h2>Why choose Digitalbank?</h2>
          <p>
            We leverage Open Banking to turn your bank account into your
            financial hub. Control your finances like never before.
          </p>
        </div>

        <div className="row">
          <div className="col-lg-3 col-sm-6 feature-item">
            <Image
              src="/images/icon-online.svg"
              alt="Online banking icon"
              className="feature-icon"
              width={72}
              height={72}
            />
            <h3>Online Banking</h3>
            <p>
              Our modern web and mobile applications allow you to keep track of
              your finances wherever you are in the world.
            </p>
          </div>

          <div className="col-lg-3 col-sm-6 feature-item">
            <Image
              src="/images/icon-budgeting.svg"
              alt="Budgeting icon"
              className="feature-icon"
              width={72}
              height={72}
            />
            <h3>Simple Budgeting</h3>
            <p>
              See exactly where your money goes each month. Receive
              notifications when you're close to hitting your limits.
            </p>
          </div>

          <div className="col-lg-3 col-sm-6 feature-item">
            <Image
              src="/images/icon-onboarding.svg"
              alt="Onboarding icon"
              className="feature-icon"
              width={72}
              height={72}
            />
            <h3>Fast Onboarding</h3>
            <p>
              We don&apos;t do branches. Open your account in minutes online and
              start taking control of your finances right away.
            </p>
          </div>

          <div className="col-lg-3 col-sm-6 feature-item">
            <Image
              src="/images/icon-api.svg"
              alt="Open API icon"
              className="feature-icon"
              width={72}
              height={72}
            />
            <h3>Open API</h3>
            <p>
              Manage your savings, investments, pension, and much more from one
              account. Tracking your money has never been easier.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Feature