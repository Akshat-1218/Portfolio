import React, { useRef, useState } from 'react'
import { navLinks } from '../../constants/navbarConstants'
import "./Navbar.scss"
import gsap from 'gsap'
import { ScrollTrigger, ScrollToPlugin } from 'gsap/all'
import { useGSAP } from "@gsap/react"

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin)


const Navbar = () => {
    const panelRef = useRef(null)
    const [open, setOpen] = useState(false)

    useGSAP(() => {
        if (!panelRef.current) return;
        gsap.set(panelRef.current, {
            height: 0,
            opacity: 0,
            y: -8,
            pointerEvents: "none"
        })
    }, []);

    const animatePanel = (next) => {
        const panel = panelRef.current;
        if (!panel) return;
        gsap.to(panel, {
            height: next ? 'auto' : 0,
            opacity: next ? 1 : 0,
            y: next ? 1 : 0,
            duration: 0.25,
            ease: "power2.out",
            onStart: () => gsap.set(panel, { pointerEvents: "auto" }),
            onComplete: () => {
                if (!next) gsap.set(panel, { pointerEvents: "none" })
            },
        })
    }

    const toggle = () => {
        setOpen((prev) => {
            const next = !prev;
            animatePanel(next);
            return next;
        });
    }

    const goTo = (id) => (e) => {
        e.preventDefault();
        const el = document.getElementById(id);
        if (!el) return
        if (open) {
            setOpen(false)
            animatePanel(false)
        }
        ScrollTrigger.refresh();
        gsap.to(window, {
            duration: 1,
            ease: "power3.out",
            scrollTo: { y: el, offsetY: 80 }
        })
    }
    return (
        <nav className='navbar'>
            <div className='navbar-wrapper'>
                <a href="#home" className='nav-home' onClick={goTo("home")} aria-label='Home'>
                    <img src="./assets/images/common/icons8-home.svg" alt="" />
                </a>
                <ul className="nav-links">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a href={`#${link.id}`} onClick={goTo(link.id)}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              className="download-button"
              href="/assets/files/cv.pdf"
            >
              RESUME
            </a>
          </li>
        </ul>

                <button type='button' className={`nav-burger ${open ? "is-open" : ""}`} aria-label='Toggle menu' aria-expanded={open} aria-controls='nav-panel' onClick={toggle}>

                    <span className='bar'></span>
                    <span className='bar'></span>
                    <span className='bar'></span>
                </button>
            </div>

            <div className="nav-panel" ref={panelRef}>
                {navLinks.map((link) => (
                    <a key={link.id} href={`#${link.id}`} onClick={goTo(link.id)}>
                        {link.label}
                    </a>
                ))}
                <a href="/assets/files/cv.pdf" className='download-button' download="cv.pdf">RESUME</a>
            </div>
        </nav>
    )
}

export default Navbar

