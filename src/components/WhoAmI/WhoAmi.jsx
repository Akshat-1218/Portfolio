import React, { useRef } from "react";
import "./WhoAmi.scss";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import SplitType from "split-type";
import { aboutmeDescription } from "../../constants/aboutmeConstants";

gsap.registerPlugin(ScrollTrigger);

/**
 * @author Sisvanthkumar Sathivadivel
 * @returns WhoAmI component with a scroll-revealed introduction and a stylized monogram panel.
 */
const WhoAmI = () => {
  const sectionRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const root = sectionRef.current;
    const p = textRef.current;
    if (!root || !p) return;

    const split = new SplitType(p, {
      types: "words",
      wordClass: "whoami-word",
      tagName: "span",
    });

    gsap.set(split.words, { opacity: 0.15 });

    const tween = gsap.to(split.words, {
      opacity: 1,
      stagger: 0.02,
      ease: "none",
      scrollTrigger: {
        trigger: root,
        start: "top 70%",
        end: "bottom 40%",
        scrub: true,
        invalidateOnRefresh: true,
      },
    });

    const refresh = () => ScrollTrigger.refresh();

    requestAnimationFrame(refresh);

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      split.revert();
    };
  }, { scope: sectionRef });


  return (
    <section className="whoami-section" id="aboutMe">
      <h1 className="whoami-sub-heading">01. About Me</h1>
      <div className="whoami-content " ref={sectionRef}>
        <div className="whoami-inner">
          <p className="split" ref={textRef}>
            {aboutmeDescription}
          </p>
          <div
            className="whoami-visual"
            role="img"
            aria-label="Stylized AP monogram for Akshat Pandey"
          >
            <span className="whoami-visual-eyebrow" aria-hidden="true">
              ABOUT THE DEVELOPER
            </span>
            <span className="whoami-monogram" aria-hidden="true">AP</span>
            <span className="whoami-visual-caption" aria-hidden="true">
              <span>AKSHAT PANDEY</span>
              <span>FULL-STACK DEVELOPER</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoAmI;