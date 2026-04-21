"use client";
import React, { useState, useEffect } from 'react'
import Image from 'next/image'

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const hamburgerBtn = document.getElementById('hamburgerBtn')
    const mobileMenu = document.getElementById('mobileMenu')
    const menuBackdrop = document.getElementById('menuBackdrop')

    const toggleMenu = () => {
      setIsMenuOpen(!isMenuOpen)
    }

    const closeMenu = () => {
      setIsMenuOpen(false)
    }

    if (hamburgerBtn) {
      hamburgerBtn.addEventListener('click', toggleMenu)
    }

    if (menuBackdrop) {
      menuBackdrop.addEventListener('click', closeMenu)
    }

    return () => {
      if (hamburgerBtn) {
        hamburgerBtn.removeEventListener('click', toggleMenu)
      }
      if (menuBackdrop) {
        menuBackdrop.removeEventListener('click', closeMenu)
      }
    }
  }, [isMenuOpen])

  useEffect(() => {
    const mobileMenu = document.getElementById('mobileMenu')
    const menuBackdrop = document.getElementById('menuBackdrop')

    if (isMenuOpen) {
      if (mobileMenu) mobileMenu.classList.add('open')
      if (menuBackdrop) menuBackdrop.classList.add('open')
    } else {
      if (mobileMenu) mobileMenu.classList.remove('open')
      if (menuBackdrop) menuBackdrop.classList.remove('open')
    }
  }, [isMenuOpen])

  return (
    <>
      <nav className="site-nav navbar py-0" style={{ height: '64px' }}>
        <div className="container-xl d-flex align-items-center justify-content-between w-100">
          <a className="navbar-brand" href="#">
            <Image src="/images/logo-dark.svg" alt="Digitalbank logo" width={120} height={30} />
          </a>

          <ul className="desktop-nav-links d-none d-md-flex list-unstyled mb-0 gap-1 align-items-center h-100">
            <li><a className="nav-link" href="#">Home</a></li>
            <li><a className="nav-link" href="#">About</a></li>
            <li><a className="nav-link" href="#">Contact</a></li>
            <li><a className="nav-link" href="#">Blog</a></li>
            <li><a className="nav-link" href="#">Careers</a></li>
          </ul>

          <a href="#" className="btn-invite desktop-invite d-none d-md-inline-block">Request Invite</a>

          <button
            className="mobile-hamburger d-md-none d-flex align-items-center border-0 bg-transparent p-0"
            id="hamburgerBtn"
            aria-label="Toggle menu"
          >
            <Image
              src="/images/icon-hamburger.svg"
              alt="menu"
              id="hamburgerIcon"
              width={16}
              height={16}
              style={{ height: '16px' }}
            />
          </button>
        </div>
      </nav>

      <div className="menu-backdrop" id="menuBackdrop"></div>

      <div className="mobile-menu" id="mobileMenu">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Contact</a>
        <a href="#">Blog</a>
        <a href="#">Careers</a>
      </div>
    </>
  )
}

export default Navbar