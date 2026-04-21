import React from 'react'
import Image from 'next/image'

function Article() {
  return (
    <section className="articles">
      <div className="container-xl">
        <h2>Latest Articles</h2>

        <div className="row g-4">
          <div className="col-lg-3 col-sm-6">
            <div className="article-card h-100">
              <Image src="/images/image-currency.jpg" alt="Currency notes" width={300} height={200} />
              <div className="article-body">
                <p className="article-author">By Claire Robinson</p>
                <h4 className="article-title">
                  Receive money in any currency with no fees
                </h4>
                <p className="article-excerpt">
                  The world is getting smaller and we&apos;re becoming more mobile.
                  So why should you be forced to only receive money in a single
                  …
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6">
            <div className="article-card h-100">
              <Image
                src="/images/image-restaurant.jpg"
                alt="Restaurant dining"
                width={300}
                height={200}
              />
              <div className="article-body">
                <p className="article-author">By Wilson Hutton</p>
                <h4 className="article-title">
                  Treat yourself without worrying about money
                </h4>
                <p className="article-excerpt">
                  Our simple budgeting feature allows you to separate out your
                  spending and set realistic limits each month. That means you …
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6">
            <div className="article-card h-100">
              <Image src="/images/image-plane.jpg" alt="Airplane in sky" width={300} height={200} />
              <div className="article-body">
                <p className="article-author">By Wilson Hutton</p>
                <h4 className="article-title">
                  Take your Digitalbank card wherever you go
                </h4>
                <p className="article-excerpt">
                  We want you to enjoy your travels. This is why we don&apos;t charge
                  any fees on purchases while you&apos;re abroad. We&apos;ll even show you
                  …
                </p>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-sm-6">
            <div className="article-card h-100">
              <Image
                src="/images/image-confetti.jpg"
                alt="Confetti celebration"
                width={300}
                height={200}
              />
              <div className="article-body">
                <p className="article-author">By Claire Robinson</p>
                <h4 className="article-title">
                  Our invite-only Beta accounts are now live!
                </h4>
                <p className="article-excerpt">
                  After a lot of hard work by the whole team, we&apos;re excited to
                  launch our closed beta. It&apos;s easy to request an invite through
                  the site …
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Article