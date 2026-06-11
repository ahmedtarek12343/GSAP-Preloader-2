import React from "react";
import "./App.css";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import SplitText from "gsap/src/SplitText";
import CustomEase from "gsap/src/CustomEase";
gsap.registerPlugin(SplitText, CustomEase);
CustomEase.create("hop", "0.9,0,0.1,1");
CustomEase.create("glide", "0.8,0,0.2,1");

const App = () => {
  useGSAP(() => {
    const introImages = gsap.utils.toArray(".intro-img");
    const introImgScale = 0.2;
    const introImgGap = 40;
    const introImgRotations = [-15, 5, -7.5, 10, -2.5];

    const introImgScaledWidth = window.innerWidth * introImgScale;
    const introImgRowWidth = introImgScaledWidth * 5 + introImgGap * 4;
    const introImgCenteredX = (window.innerWidth - introImgRowWidth) / 2;
    const introImgOffScreenX = introImgCenteredX - window.innerWidth * 1.3;

    introImages.forEach((img, i) => {
      const centeredX =
        introImgCenteredX +
        i * (introImgScaledWidth + introImgGap) +
        introImgScaledWidth / 2 -
        window.innerWidth / 2;

      const offScreenX =
        introImgOffScreenX +
        i * (introImgScaledWidth + introImgGap) +
        introImgScaledWidth / 2 -
        window.innerWidth / 2;

      img.dataset.centeredX = centeredX;

      gsap.set(img, {
        scale: introImgScale,
        x: offScreenX,
        rotation: introImgRotations[i],
        borderRadius: "2.5rem",
      });
    });
    SplitText.create("nav a,.hero-header h1,.hero-social p,.hero-social a", {
      type: "lines",
      linesClass: "line",
      mask: "lines",
      autoSplit: true,
    });

    gsap.set(".line", { y: "125%" });

    const tl = gsap.timeline({ delay: 1 });

    tl.to(".preloader", {
      scaleX: 1,
      duration: 1.5,
      ease: "glide",
      onComplete: () => {
        gsap.set(".preloader", { transformOrigin: "right" });
      },
    });

    tl.to(".preloader", {
      scaleX: 0,
      duration: 1.25,
      ease: "hop",
    });

    tl.to(
      ".preloader-overlay",
      {
        clipPath: "polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)",
        duration: 1,
        ease: "hop",
      },
      "<0.75",
    );

    introImages.forEach((img) => {
      tl.to(
        img,
        {
          x: parseFloat(img.dataset.centeredX),
          duration: 1.5,
          ease: "glide",
        },
        "<0.025",
      );
    });

    tl.to(
      ".intro-img:nth-child(1), .intro-img:nth-child(2)",
      {
        x: "-100vw",
        duration: 1.5,
        ease: "glide",
      },
      "spread",
    );
    tl.to(
      ".intro-img:nth-child(4), .intro-img:nth-child(5)",
      {
        x: "100vw",
        duration: 1.5,
        ease: "glide",
      },
      "spread",
    );

    tl.to(
      ".hero-img",
      {
        scale: 1,
        x: 0,
        rotation: 0,
        borderRadius: 0,
        duration: 1.5,
        ease: "glide",
      },
      "<",
    );

    tl.to(
      "nav .line",
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      },
      "<1",
    );
    tl.to(
      ".hero-header .line",
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      },
      "<",
    );
    tl.to(
      ".hero-social .line",
      {
        y: "0%",
        duration: 1,
        stagger: 0.1,
        ease: "power3.out",
      },
      "<0.25",
    );
  });
  return (
    <div>
      <div className="preloader-overlay">
        <div className="preloader"></div>
      </div>

      <nav>
        <div className="nav-logo">
          <a href="#">
            Foundary & Form <br /> Industrial Design Consultancy
          </a>
        </div>
        <div className="nav-items">
          <a href="#">Our Work</a>
          <a href="#">Services</a>
          <a href="#">The Studio</a>
          <a href="#">Thought</a>
        </div>
      </nav>
      <section className="hero">
        <div className="intro-img">
          <img src="/81kuoD1JTqL._AC_UF894,1000_QL80_.jpg" alt="" />
        </div>
        <div className="intro-img">
          <img src="/81kuoD1JTqL._AC_UF894,1000_QL80_.jpg" alt="" />
        </div>
        <div className="intro-img hero-img">
          <img src="/cinema_chairs_dark_159821_1280x720.jpg" alt="" />
        </div>
        <div className="intro-img">
          <img src="/81kuoD1JTqL._AC_UF894,1000_QL80_.jpg" alt="" />
        </div>
        <div className="intro-img">
          <img src="/81kuoD1JTqL._AC_UF894,1000_QL80_.jpg" alt="" />
        </div>

        <div className="hero-content">
          <div className="hero-header">
            <h1>
              We Design objects that carry the weight of their own
              conviction,where every curve and joint exists not for beauty but
              because the material demanded it.
            </h1>
          </div>
          <div className="hero-social">
            <p>Say Hello</p>
            <a href="">info@foundryandform.com</a>
            <a href="">View Enquiries</a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default App;
