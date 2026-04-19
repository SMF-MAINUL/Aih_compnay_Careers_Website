document.addEventListener('DOMContentLoaded', () => {
    // 1. Sidebar Navigation Toggle
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Logic to switch sections can be added here
            console.log("Navigating to:", this.dataset.target);
        });
    });

    // 2. Job List Horizontal Scroll
    const jobList = document.getElementById('jobList');
    const nextBtn = document.getElementById('nextBtn');
    const prevBtn = document.getElementById('prevBtn');

    nextBtn.addEventListener('click', () => {
        jobList.scrollLeft += 320; // Scroll width + gap
    });

    prevBtn.addEventListener('click', () => {
        jobList.scrollLeft -= 320;
    });

    // 3. Floating Animation for Banner (Optional visual effect)
    const banner = document.querySelector('.hero-banner');
    banner.addEventListener('mousemove', (e) => {
        const x = (window.innerWidth / 2 - e.pageX) / 50;
        const y = (window.innerHeight / 2 - e.pageY) / 50;
        banner.style.transform = `rotateY(${x}deg) rotateX(${y}deg)`;
    });

    banner.addEventListener('mouseleave', () => {
        banner.style.transform = `rotateY(0deg) rotateX(0deg)`;
    });
});



// // index.html থেকে jobs.html এ যাওয়ার জন্য
// window.location.href = "jobs.html";

// const navItems = document.querySelectorAll(".nav-item");
// const app = document.getElementById("app");

// // ACTIVE TAB SET
// function setActive(page) {
//   navItems.forEach(item => {
//     item.classList.toggle("active", item.dataset.page === page);
//   });
// }

// // PAGE LOAD FUNCTION
// function loadPage(page, push = true) {

//   fetch(`pages/${page}.html`)
//     .then(res => res.text())
//     .then(html => {

//       // inject content
//       app.innerHTML = html;

//       // active tab update
//       setActive(page);

//       // URL update (optional)
//       if (push) {
//         history.pushState({ page }, "", `#${page}`);
//       }
//     });
// }

// // CLICK EVENT
// navItems.forEach(item => {
//   item.addEventListener("click", () => {
//     const page = item.dataset.page;
//     loadPage(page);
//   });
// });

// // BACK BUTTON SUPPORT
// window.addEventListener("popstate", (e) => {
//   loadPage(e.state?.page || "home", false);
// });

// // DEFAULT LOAD
// window.addEventListener("DOMContentLoaded", () => {
//   const page = location.hash.replace("#", "") || "home";
//   loadPage(page, false);
// });


// navItems.forEach(item => {
//   item.addEventListener("click", () => {

//     let page = item.dataset.page;

//     // 🔥 handle custom route like job/jobs
//     if (page.includes("/")) {
//       page = page.split("/")[1]; // job/jobs → jobs
//     }

//     loadPage(page);
//   });
// });





const jobData = [
  {
    tag: "Full-Time",
    icon: "bi-code-square",
    title: "Flutter Developer",
    desc: "Building high-performance mobile apps for BastobShop."
  },
  {
    tag: "Urgent",
    icon: "bi-robot",
    title: "AI Research Intern",
    desc: "Working on U²-Net and RAG-based LLM systems."
  },
  {
    tag: "Creative",
    icon: "bi-play-circle",
    title: "Video Editor",
    desc: "Producing high-quality tech content and ads."
  },
  {
    tag: "Remote",
    icon: "bi-database",
    title: "Backend Engineer",
    desc: "Node.js & Python server-side management."
  },
  {
    tag: "Remote",
    icon: "bi-database",
    title: "Backend Engineer",
    desc: "Node.js & Python server-side management."
  },
  {
    tag: "Remote",
    icon: "bi-database",
    title: "Backend Engineer",
    desc: "Node.js & Python server-side management."
  }
];

function renderJobs() {
  const container = document.getElementById("jobList");

  container.innerHTML = jobData.map(job => `
    <div class="job-card">
      <div class="job-tag">${job.tag}</div>
      <i class="bi ${job.icon} job-icon"></i>
      <h4>${job.title}</h4>
      <p>${job.desc}</p>
      <button class="apply-small">View Details</button>
    </div>
  `).join("");
}

window.addEventListener("DOMContentLoaded", renderJobs);



const slider = document.getElementById("jobList");

let isDown = false;
let startX;
let scrollLeft;

slider.addEventListener("mousedown", (e) => {
  isDown = true;
  slider.classList.add("active");
  startX = e.pageX - slider.offsetLeft;
  scrollLeft = slider.scrollLeft;
});

slider.addEventListener("mouseleave", () => {
  isDown = false;
});

slider.addEventListener("mouseup", () => {
  isDown = false;
});

slider.addEventListener("mousemove", (e) => {
  if (!isDown) return;
  e.preventDefault();
  const x = e.pageX - slider.offsetLeft;
  const walk = (x - startX) * 2;
  slider.scrollLeft = scrollLeft - walk;
});





const navItems = document.querySelectorAll(".nav-item");

// CLICK EVENT
navItems.forEach(item => {
  item.addEventListener("click", () => {

    const page = item.dataset.page;

    // 🔥 IF FULL PAGE NAVIGATION REQUIRED
    if (page === "job/jobs") {
      window.location.href = "pages/job/jobs.html";
      return;
    }

    // 🔥 SPA LOAD FOR OTHER PAGES
    loadPage(page);
  });
});


