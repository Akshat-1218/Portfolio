import React, { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import "./Certifications.scss";

gsap.registerPlugin(ScrollTrigger);

const CERTIFICATES = [
  { title: "Oracle Certified Professional", image: "oracle-certificate.jpg" },
  { title: "Infosys Cloud Computing", image: "infosys-certificate.jpg" },
  { title: "Python certificate", image: "python-certificate.jpg" },
  { title: "TCS certificate", image: "tcs-certificate.jpg" },
];

const Certifications = () => {
  const sectionRef = useRef(null);

  useGSAP(
    () => {
      const root = sectionRef.current;
      if (!root) return;

      const imgs = gsap.utils.toArray(".right .slide img", root);
      const cleanups = [];

      imgs.forEach((img) => {
        gsap.set(img, {
          transformPerspective: 650,
          transformOrigin: "50% 50%",
          willChange: "transform",
        });

        const rx = gsap.quickTo(img, "rotationX", { duration: 0.25, ease: "power3.out" });
        const ry = gsap.quickTo(img, "rotationY", { duration: 0.25, ease: "power3.out" });
        const tx = gsap.quickTo(img, "x", { duration: 0.25, ease: "power3.out" });
        const ty = gsap.quickTo(img, "y", { duration: 0.25, ease: "power3.out" });

        const onMove = (e) => {
          const r = img.getBoundingClientRect();
          const px = (e.clientX - r.left) / r.width;
          const py = (e.clientY - r.top) / r.height;

          rx(gsap.utils.interpolate(15, -15, py));
          ry(gsap.utils.interpolate(-15, 15, px));
          tx(gsap.utils.interpolate(-30, 30, px));
          ty(gsap.utils.interpolate(-30, 30, py));
        };

        const onLeave = () => {
          rx(0);
          ry(0);
          tx(0);
          ty(0);
        };

        img.addEventListener("pointermove", onMove);
        img.addEventListener("pointerleave", onLeave);

        cleanups.push(() => {
          img.removeEventListener("pointermove", onMove);
          img.removeEventListener("pointerleave", onLeave);
        });
      });

      const list = root.querySelector(".certification-list");
      const fill = root.querySelector(".fill");
      if (!list) return;

      const listItems = gsap.utils.toArray("li", list);
      const slides = gsap.utils.toArray(".slide", root);

      const count = Math.min(listItems.length, slides.length);
      if (!count) return;

      gsap.set(slides, { autoAlpha: 0 });
      listItems.forEach((li) => li.classList.remove("active"));

      listItems[0]?.classList.add("active");
      slides[0] && gsap.set(slides[0], { autoAlpha: 1 });

      const minScale = 1 / count;
      const setFillScale = fill ? gsap.quickSetter(fill, "scaleY") : null;
      if (fill) gsap.set(fill, { transformOrigin: "top left", scaleY: minScale });

      let activeIndex = 0;

      const showIndex = (next) => {
        if (next === activeIndex) return;

        listItems[activeIndex]?.classList.remove("active");
        listItems[next]?.classList.add("active");

        slides[activeIndex] &&
          gsap.to(slides[activeIndex], { autoAlpha: 0, duration: 0.2, overwrite: true });
        slides[next] && gsap.to(slides[next], { autoAlpha: 1, duration: 0.2, overwrite: true });

        activeIndex = next;
      };

      const st = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: () => "+=" + count * 0.8 * window.innerHeight, // refresh-safe
        pin: true,
        scrub: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate(self) {
          if (setFillScale) setFillScale(minScale + self.progress * (1 - minScale));
          showIndex(Math.round(self.progress * (count - 1)));
        },
      });

      showIndex(Math.round(st.progress * (count - 1)));

      return () => {
        cleanups.forEach((fn) => fn());
        st.kill();
      };
    },
    { scope: sectionRef }
  );

  return (
    <section className="section pin-section" id="certification" ref={sectionRef}>
      <div className="certification-header">
        <p className="sub-heading">05. CERTIFICATIONS</p>
        <h2>CERTIFICATIONS AND HONORS</h2>
        <p className="certification-description">
          Certificates and learning milestones across programming, software development, and cloud technologies.
        </p>
      </div>

      <div className="content">
        <ul className="certification-list">
          {CERTIFICATES.map((certificate) => (
            <li key={certificate.image}>{certificate.title}</li>
          ))}
        </ul>

        <div className="fill" />

        <div className="right">
          {CERTIFICATES.map((certificate) => (
            <div className="slide center" key={certificate.image}>
              <img
                src={`/assets/images/certificates/${certificate.image}`}
                alt={certificate.title}
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;