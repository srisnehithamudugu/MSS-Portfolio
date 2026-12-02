
/* ==========================================
   SATYA SRI SNEHITHA MUDUGU
   PROFESSIONAL PORTFOLIO JAVASCRIPT
========================================== */

// 1. MOBILE NAVIGATION

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

if (menuToggle && nav) {
  menuToggle.addEventListener("click", () => {
    nav.classList.toggle("open");
    menuToggle.textContent =
      nav.classList.contains("open") ? "✕" : "☰";
  });

  document.querySelectorAll("#nav a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuToggle.textContent = "☰";
    });
  });
}


// 2. SCROLL REVEAL ANIMATION

const revealElements = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealElements.forEach(element => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach(element => {
    element.classList.add("visible");
  });
}


// 3. SCROLL PROGRESS INDICATOR

const progress = document.getElementById("progress");

function updateProgress() {
  if (!progress) return;

  const scrollHeight =
    document.documentElement.scrollHeight - window.innerHeight;

  const percentage =
    scrollHeight > 0
      ? (window.scrollY / scrollHeight) * 100
      : 0;

  progress.style.width = percentage + "%";
}

window.addEventListener("scroll", updateProgress, {
  passive: true
});

updateProgress();


// 4. DYNAMIC FOOTER YEAR

const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}


// 5. ACTIVE NAVIGATION SECTION

const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("#nav a");

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px"
    }
  );

  sections.forEach(section => {
    sectionObserver.observe(section);
  });
}



/* ===== MESSAGE ME FORM ===== */

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const status = document.getElementById("formStatus");
        const button = contactForm.querySelector("button");

        status.textContent = "Sending your message...";
        button.disabled = true;

        try {

            const response = await fetch(contactForm.action, {
                method: "POST",
                body: new FormData(contactForm),
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {

                status.textContent = "Message sent successfully! Thank you.";
                contactForm.reset();

            } else {

                status.textContent = "Unable to send your message. Please try again.";

            }

        } catch (error) {

            status.textContent = "Network error. Please try again.";

        } finally {

            button.disabled = false;

        }

    });

}
