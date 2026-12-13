import { useLayoutEffect, useRef, useState } from "react";

import { gsap } from "gsap";
import { CustomEase } from "gsap/CustomEase";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "../styles/LandingPage.css";

gsap.registerPlugin(CustomEase, ScrollToPlugin, ScrollTrigger);

export default function LandingPage() {
  const pageRef = useRef<HTMLElement | null>(null);
const menuRef = useRef<HTMLDivElement | null>(null);
const boxRef = useRef<HTMLDivElement | null>(null);
const storyRef = useRef<HTMLElement | null>(null);

const handleWatchStory = () => {
  const story = storyRef.current;

  if (!story) return;

  gsap.to(window, {
    duration: 1.4,
    scrollTo: {
      y: story,
      offsetY: 0,
    },
    ease: "power3.inOut",
  });
};

  const [menuOpen, setMenuOpen] = useState(false);

  // =========================================================
  // LANDING PAGE INTRO ANIMATION
  // =========================================================

  useLayoutEffect(() => {
    const page = pageRef.current;

    if (!page) return;

    const ctx = gsap.context(() => {
      const intro = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      intro
        .from(".landing-scene", {
          scale: 1.08,
          opacity: 0,
          duration: 1.8,
        })

        .from(
          ".landing-overlay",
          {
            opacity: 0,
            duration: 1.2,
          },
          "-=1.1",
        )

        .from(
          ".landing-menu",
          {
            y: -12,
            opacity: 0,
            duration: 0.7,
          },
          "-=0.7",
        )

        .from(
          ".landing-auth",
          {
            y: -12,
            opacity: 0,
            duration: 0.7,
          },
          "<",
        )

        .from(
          ".landing-brand",
          {
            y: 25,
            opacity: 0,
            duration: 1,
          },
          "-=0.35",
        )

        .from(
          ".landing-statement",
          {
            y: 25,
            opacity: 0,
            duration: 0.9,
          },
          "-=0.65",
        )

        // -----------------------------------------------------
        // BOX ENTRANCE
        // -----------------------------------------------------

        .fromTo(
          ".landing-box",
          {
            y: 35,
            scale: 0.96,
            opacity: 0,
          },
          {
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.15,
            ease: "power2.out",
          },
          "-=0.65",
        )

        .fromTo(
          ".landing-box-note",
          {
            y: 15,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
          },
          "-=0.7",
        )

        .from(
          ".landing-story",
          {
            y: 15,
            opacity: 0,
            duration: 0.8,
          },
          "-=0.65",
        );
    }, page);

    return () => ctx.revert();
  }, []);


  // =========================================================
// STORY SECTION SCROLL ANIMATION
// =========================================================

useLayoutEffect(() => {
  const page = pageRef.current;

  if (!page) return;

  const ctx = gsap.context(() => {
    const storyTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".landing-story-section",
        start: "top 72%",
        end: "top 35%",
        toggleActions: "play none none reverse",
      },
    });

    storyTimeline
      .from(".landing-story-eyebrow", {
        y: 24,
        opacity: 0,
        duration: 0.7,
        ease: "power3.out",
      })
      .from(
        ".landing-story-heading",
        {
          y: 50,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
        },
        "-=0.4",
      )
      .from(
        ".landing-story-description",
        {
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power3.out",
        },
        "-=0.55",
      )
      .from(
        ".landing-story-signature",
        {
          y: 20,
          opacity: 0,
          duration: 0.7,
          ease: "power3.out",
        },
        "-=0.45",
      );
  }, page);

  return () => ctx.revert();
}, []);

  // =========================================================
  // MENU ANIMATION
  // =========================================================

  useLayoutEffect(() => {
    const menu = menuRef.current;

    if (!menu) return;

    if (menuOpen) {
      gsap.set(menu, {
        display: "flex",
      });

      gsap
        .timeline()
        .to(menu, {
          opacity: 1,
          duration: 0.45,
          ease: "power2.out",
        })

        .fromTo(
          ".landing-menu-panel",
          {
            yPercent: -100,
          },
          {
            yPercent: 0,
            duration: 0.8,
            ease: "power4.inOut",
          },
          "-=0.35",
        )

        .from(
          ".landing-menu-item",
          {
            y: 30,
            opacity: 0,
            stagger: 0.08,
            duration: 0.7,
            ease: "power3.out",
          },
          "-=0.3",
        )

        .from(
          ".landing-menu-footer",
          {
            y: 15,
            opacity: 0,
            duration: 0.6,
          },
          "-=0.4",
        );
    } else {
      gsap.to(menu, {
        opacity: 0,
        duration: 0.35,
        ease: "power2.in",
        onComplete: () => {
          gsap.set(menu, {
            display: "none",
          });
        },
      });
    }
  }, [menuOpen]);

  // =========================================================
  // KEEPSAKE BOX INTERACTION
  // =========================================================

  useLayoutEffect(() => {
    const page = pageRef.current;
    const box = boxRef.current;

    if (!page || !box) return;

    /*
     * IMPORTANT:
     * The ambient animation waits until the box entrance
     * animation has finished.
     *
     * This prevents GSAP animations from fighting over the
     * box transform during the initial page load.
     */

    const ambient = gsap.to(box, {
      y: -8,
      rotateY: 2,
      rotateX: -1.5,
      duration: 3.8,
      ease: "sine.inOut",
      repeat: -1,
      yoyo: true,
      paused: true,
    });

    const startAmbientMotion = () => {
      ambient.play();
    };

    const introDelay = window.setTimeout(
      startAmbientMotion,
      3200,
    );

    // -------------------------------------------------------
    // MOUSE PARALLAX
    // -------------------------------------------------------

    const handleMouseMove = (event: MouseEvent) => {
      const { innerWidth, innerHeight } = window;

      const x =
        (event.clientX / innerWidth - 0.5) * 2;

      const y =
        (event.clientY / innerHeight - 0.5) * 2;

      gsap.to(box, {
        x: x * 14,
        y: y * 8,
        rotateY: x * 4,
        rotateX: -y * 3,
        duration: 0.8,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    // -------------------------------------------------------
    // RESET WHEN MOUSE LEAVES
    // -------------------------------------------------------

    const handleMouseLeave = () => {
      gsap.to(box, {
        x: 0,
        y: 0,
        rotateY: 0,
        rotateX: 0,
        duration: 1.2,
        ease: "power3.out",
        overwrite: "auto",
      });
    };

    page.addEventListener(
      "mousemove",
      handleMouseMove,
    );

    page.addEventListener(
      "mouseleave",
      handleMouseLeave,
    );

    return () => {
      window.clearTimeout(introDelay);

      page.removeEventListener(
        "mousemove",
        handleMouseMove,
      );

      page.removeEventListener(
        "mouseleave",
        handleMouseLeave,
      );

      ambient.kill();

      gsap.killTweensOf(box);
    };
  }, []);

  // =========================================================
  // RENDER
  // =========================================================

  return (
    <main
      ref={pageRef}
      className="landing-page"
    >
      {/* =====================================================
          LANDING HERO
          ===================================================== */}

      <section className="landing-hero">

        {/* ===================================================
            CINEMATIC SCENE
            =================================================== */}

        <div
          className="landing-scene"
          aria-hidden="true"
        >
          <div className="landing-scene-image" />
          <div className="landing-scene-vignette" />
          <div className="landing-scene-grain" />
        </div>

        {/* ===================================================
            ATMOSPHERIC OVERLAY
            =================================================== */}

        <div
          className="landing-overlay"
          aria-hidden="true"
        />

        {/* ===================================================
            MENU OVERLAY
            =================================================== */}

        <div
          ref={menuRef}
          className="landing-menu-overlay"
          aria-hidden={!menuOpen}
        >
          <button
            type="button"
            className="landing-menu-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <span />
            <span />
          </button>

          <div className="landing-menu-panel">
            <div className="landing-menu-heading">
              <span>KEPT</span>
              <small>
                Your private world of memories.
              </small>
            </div>

            <nav className="landing-menu-navigation">

              <a
                href="#story"
                className="landing-menu-item"
                onClick={() => setMenuOpen(false)}
              >
                <span>01</span>
                <strong>Our story</strong>
              </a>

              <a
                href="#how-it-works"
                className="landing-menu-item"
                onClick={() => setMenuOpen(false)}
              >
                <span>02</span>
                <strong>How KEPT works</strong>
              </a>

              <a
                href="/sign-in"
                className="landing-menu-item"
                onClick={() => setMenuOpen(false)}
              >
                <span>03</span>
                <strong>Sign in</strong>
              </a>

              <a
                href="/sign-up"
                className="landing-menu-item"
                onClick={() => setMenuOpen(false)}
              >
                <span>04</span>
                <strong>Create a KEPT</strong>
              </a>

            </nav>

            <div className="landing-menu-footer">
              <span>
                Made for the things worth keeping.
              </span>

              <span>© KEPT</span>
            </div>
          </div>
        </div>

        {/* ===================================================
            NAVIGATION
            =================================================== */}

        <header className="landing-header">

          <button
            type="button"
            className="landing-menu"
            aria-label={
              menuOpen
                ? "Close menu"
                : "Open menu"
            }
            aria-expanded={menuOpen}
            onClick={() =>
              setMenuOpen(
                (current) => !current,
              )
            }
          >
            <span />
            <span />
            <span />
          </button>

          <div className="landing-auth">

            <a href="/sign-in">
              Sign in
            </a>

            <a
              href="/sign-up"
              className="landing-get-started"
            >
              Get Started
            </a>

          </div>

        </header>

        {/* ===================================================
            BRAND / STATEMENT
            =================================================== */}

        <section className="landing-introduction">

          <div className="landing-brand">

            <span className="landing-brand-mark">
              KEPT
            </span>

            <span
              className="landing-brand-sprig"
              aria-hidden="true"
            >
              ◜
            </span>

          </div>

          <p className="landing-statement">
            Some things
            <br />
            are too special
            <br />
            for the ordinary place.
          </p>

        </section>

        {/* ===================================================
            KEEPSAKE BOX
            =================================================== */}

        <section
          className="landing-object"
          aria-label="The KEPT keepsake"
        >

          <div
            ref={boxRef}
            className="landing-box"
          >

            <div className="landing-box-shadow" />

            <div className="landing-box-base">
              <div className="landing-box-front" />
              <div className="landing-box-side" />
            </div>

            <div className="landing-box-lid">
              <div className="landing-box-lid-top" />
            </div>

            <div className="landing-box-ribbon" />

            <div className="landing-box-seal">
              K
            </div>

          </div>

          <p className="landing-box-note">
            A little box
            <br />
            for the people,
            <br />
            places and moments
            <br />
            that matter.
          </p>

        </section>

        {/* ===================================================
            STORY CONTROL
            =================================================== */}

       <button
  type="button"
  className="landing-story"
  onClick={handleWatchStory}
>
          <span className="landing-story-button">
            <span className="landing-story-play">
              ▶
            </span>
          </span>

          <span className="landing-story-copy">
            <strong>
              Watch the story
            </strong>

            <small>
              1 min
            </small>
          </span>

        </button>

        {/* ===================================================
            SCROLL CUE
            =================================================== */}

        <div
          className="landing-scroll-cue"
          aria-hidden="true"
        >
          <span />
        </div>

      </section>

      {/* =======================================================
          STORY SECTION
          ======================================================= */}

      <section
  ref={storyRef}
  id="story"
  className="landing-story-section"
>

        <div className="landing-story-inner">

          <span className="landing-story-eyebrow">
            A place for what matters.
          </span>

          <h2 className="landing-story-heading">
            Some memories
            <br />
            deserve <em>more</em>
            <br />
            than a moment.
          </h2>

          <p className="landing-story-description">
            KEPT gives you a private place to
            gather the photographs, words,
            voices, places and little moments
            that make a person unforgettable.
          </p>

          <div className="landing-story-signature">
            <span>
              Made to be kept.
            </span>

            <span>
              — KEPT
            </span>
          </div>

        </div>

      </section>

    </main>
  );
}