// Smooth scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener("click", function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth"
    });
  });
});

// Fade-in animation
// GSAP Animations
gsap.registerPlugin(ScrollTrigger);

// Hero text animation
gsap.from(".overlay h1", {
  y: 100,
  opacity: 0,
  duration: 1.5,
  ease: "power3.out"
});

gsap.from(".overlay p", {
  y: 50,
  opacity: 0,
  duration: 1.2,
  delay: 0.5,
  ease: "power3.out"
});

gsap.from(".overlay .btn", {
  scale: 0,
  opacity: 0,
  duration: 1,
  delay: 1,
  ease: "back.out(1.7)"
});

// Services cards animation on scroll
gsap.utils.toArray(".services .card").forEach((card, i) => {
  gsap.from(card, {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: i * 0.2,
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });
});

// Portfolio images animation on scroll
gsap.utils.toArray(".gallery img").forEach((img, i) => {
  gsap.from(img, {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: i * 0.1,
    scrollTrigger: {
      trigger: img,
      start: "top 85%",
      toggleActions: "play none none none"
    }
  });
});

// Pricing cards animation
gsap.utils.toArray(".pricing .card").forEach((card, i) => {
  gsap.from(card, {
    y: 50,
    opacity: 0,
    duration: 1,
    delay: i * 0.2,
    scrollTrigger: {
      trigger: card,
      start: "top 80%",
      toggleActions: "play none none none"
    }
  });
});

// CTA button animation
gsap.from(".cta h2", {
  y: 50,
  opacity: 0,
  duration: 1,
  scrollTrigger: {
    trigger: ".cta",
    start: "top 80%"
  }
});

gsap.from(".cta .btn", {
  scale: 0,
  opacity: 0,
  duration: 1,
  delay: 0.3,
  scrollTrigger: {
    trigger: ".cta",
    start: "top 80%"
  }
});

// Video Rescaling Starts//
const heroVideo = document.querySelector(".hero video");

// Optional: small scale effect on window resize
function scaleVideo() {
  const aspectRatio = heroVideo.videoWidth / heroVideo.videoHeight;
  const windowRatio = window.innerWidth / window.innerHeight;

  if (windowRatio > aspectRatio) {
    // window wider than video → scale height
    heroVideo.style.width = "100%";
    heroVideo.style.height = "auto";
  } else {
    // window taller → scale width
    heroVideo.style.width = "auto";
    heroVideo.style.height = "100%";
  }
}

// Run on load
heroVideo.addEventListener("loadedmetadata", scaleVideo);
// Run on resize
window.addEventListener("resize", scaleVideo);

/* Optional: change navbar background on scroll */
window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(255, 255, 255, 0.2)";
    navbar.style.padding = "15px 60px";
  } else {
    navbar.style.background = "rgba(255, 255, 255, 0.1)";
    navbar.style.padding = "20px 60px";
  }
});


