// footer.js
class SpecialFooter extends HTMLElement {
    connectedCallback() {
        this.innerHTML = `
          <footer class="footer-premium text-white pt-5 pb-3">
    <div class="container">
      <div class="row g-4">

        <div class="col-lg-4 col-md-6">
          <h3 class="fw-bold text-white mb-3">AIH <span class="text-cyan" style="color: #dcf30b;">Company</span></h3>
          <p class="text-light-50 small mb-4" style="max-width: 300px;">
            Next-generation technology firm specializing in AI, Software, and Web Solutions. Empowering the future since
            2020.
          </p>

          <div class="d-flex gap-2">
            <a href="https://twitter.com/AIH_Company" class="social-btn-premium tw-hover" target="_blank"
              aria-label="Twitter">
              <i class="bi bi-twitter"></i>
            </a>
            <a href="https://www.facebook.com/people/AIH-Company/61586793742207/" class="social-btn-premium fb-hover"
              target="_blank" aria-label="Facebook">
              <i class="bi bi-facebook"></i>
            </a>
            <a href="https://www.instagram.com/aihcompany" class="social-btn-premium ins-hover" target="_blank"
              aria-label="Instagram">
              <i class="bi bi-instagram"></i>
            </a>
            <a href="https://wa.me/8801617963617" class="social-btn-premium wa-hover" target="_blank"
              aria-label="WhatsApp">
              <i class="bi bi-whatsapp"></i>
            </a>
            <a href="https://www.youtube.com/@aihcompany" class="social-btn-premium yt-hover" target="_blank"
              aria-label="YouTube">
              <i class="bi bi-youtube"></i>
            </a>
          </div>
        </div>

        <div class="col-lg-2 col-md-6">
          <h5 class="text-white mb-3 fs-6 text-uppercase spacing-1">Company</h5>
          <ul class="list-unstyled footer-links">
            <li><a href="#about">About Us</a></li>
            <li><a href="#services">Our Services</a></li>
            <li><a href="#projects">Case Studies</a></li>
            <li><a href="#team">Meet the Team</a></li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-6">
          <h5 class="text-white mb-3 fs-6 text-uppercase spacing-1">Solutions</h5>
          <ul class="list-unstyled footer-links">
            <li><a href="#">AI Development</a></li>
            <li><a href="#">Custom Software</a></li>
            <li><a href="#">Web Application</a></li>
            <li><a href="#">Mobile Apps</a></li>
          </ul>
        </div>

        <div class="col-lg-3 col-md-6">
          <h5 class="text-white mb-3 fs-6 text-uppercase spacing-1">Contact</h5>
          <ul class="list-unstyled text-light-50 small">
            <li class="mb-2"><i class="bi bi-geo-alt text-cyan me-2"></i> Bangladesh</li>
            <li class="mb-2">
              <a href="mailto:mdanamuli699@gmail.com" class="text-light-50 text-decoration-none email-link">
                <i class="bi bi-envelope text-cyan me-2"></i> mdanamuli699@gmail.com
              </a>
            </li>
            <li class="mb-2">
              <a href="tel:+8801617963617" class="text-light-50 text-decoration-none phone-link">
                <i class="bi bi-telephone text-cyan me-2"></i> +880 1617-963617
              </a>
            </li>
          </ul>
        </div>
      </div>

      <hr class="border-secondary my-4 opacity-25">

      <div class="d-flex flex-column flex-md-row justify-content-between align-items-center small text-light-50">
        <p class="mb-0">&copy; 2026 <strong>AIH Company</strong>. All Rights Reserved.</p>
        <div class="mt-2 mt-md-0">
          <a href="#" class="text-light-50 text-decoration-none me-3 hover-white">Privacy Policy</a>
          <a href="#" class="text-light-50 text-decoration-none hover-white">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>
        <style>

.footer-premium {
  background-color: #050f1e;
  border-top: 1px solid rgba(255, 255, 255, 0.05);
  font-family: 'Inter', sans-serif;
  position: relative;
  overflow: hidden;
}



.text-light-50 {
  color: rgba(255, 255, 255, 0.6);
}

.spacing-1 {
  letter-spacing: 1px;
  font-weight: 700;
}

.footer-links li {
  margin-bottom: 10px;
}

.footer-links a {
  color: rgba(255, 255, 255, 0.6);
  text-decoration: none;
  transition: all 0.3s ease;
  font-size: 0.95rem;
  display: inline-block;
}

.footer-links a:hover {
  color: #dcf30b;
  transform: translateX(5px);
}

.hover-white:hover {
  color: #fff !important;
}

@media (max-width: 768px) {
  .footer-premium {
    text-align: center;
  }

  .footer-premium .d-flex.gap-2 {
    justify-content: center;
  }

  .footer-links a:hover {
    transform: none;
  }
}

/* কন্টাক্ট সেকশনের আইকন কালার */
.list-unstyled .bi {
    color: #dcf30b !important; /* এখানে আপনার পছন্দের হলুদ কালারটি দেওয়া হয়েছে */
    font-size: 1.1rem; /* আইকনটি একটু বড় দেখানোর জন্য */
    transition: all 0.3s ease;
}

/* আইকন হোভার ইফেক্ট (ঐচ্ছিক) */
.list-unstyled li:hover .bi {
    transform: scale(1.2);
    filter: drop-shadow(0 0 5px #dcf30b);
}

.email-link {
  transition: all 0.3s ease;
  display: inline-block;
}

.email-link:hover {
  color: #dcf30b !important;
  transform: translateX(5px);
}

.phone-link {
  transition: all 0.3s ease;
  display: inline-block;
}

.phone-link:hover {
  color: #dcf30b !important;
  transform: translateX(5px);
}

.footer-section {
  background-color: #0d1117;
  color: #bbb;
  font-size: 0.95rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.footer-section a.footer-link {
  color: #bbb;
  text-decoration: none;
  transition: color 0.3s ease;
}

.footer-section a.footer-link:hover {
  color: #00bcd4;
}

.mt-5 {
  margin-top: 0px;
}


.social-btn-premium {
  width: 45px;
  height: 45px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: #fff;
  font-size: 1.2rem;
  transition: all 0.4s ease;
  text-decoration: none;
  cursor: pointer;
  position: relative;
  overflow: hidden;
}
.social-btn-premium::after {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  top: 0;
  left: 0;
  transform: scale(0);
  opacity: 0;
  transition: transform 0.5s, opacity 0.5s;
}

.social-btn-premium:active::after {
  transform: scale(2);
  opacity: 1;
  transition: 0s;
}

@media (hover: hover) and (pointer: fine) {
  .yt-hover:hover {
    background: #ff0000;
    color: #fff;
    box-shadow: 0 0 15px rgba(255, 0, 0, 0.6);
    border-color: #ff0000;
    transform: scale(1.15);
  }

  .fb-hover:hover {
    background: #1877f2;
    color: #fff;
    box-shadow: 0 0 15px rgba(24, 119, 242, 0.6);
    border-color: #1877f2;
    transform: scale(1.15);
  }

  .li-hover:hover {
    background: #0a66c2;
    color: #fff;
    box-shadow: 0 0 15px rgba(10, 102, 194, 0.6);
    border-color: #0a66c2;
    transform: scale(1.15);
  }

  .tw-hover:hover {
    background: #1da1f2;
    border-color: #1da1f2;
    box-shadow: 0 0 15px rgba(29, 161, 242, 0.5);
    transform: scale(1.15);
  }

  .ins-hover:hover {
    background: #e4405f;
    border-color: #e4405f;
    box-shadow: 0 0 15px rgba(228, 64, 95, 0.5);
    transform: scale(1.15);
  }

  .wa-hover:hover {
    background: #25d366;
    border-color: #25d366;
    box-shadow: 0 0 15px rgba(37, 211, 102, 0.5);
    transform: scale(1.15);
  }
}

@media (hover: none) {
  .yt-hover {
    background: #ff0000;
    color: #fff;
    box-shadow: 0 0 15px rgba(255, 0, 0, 0.6);
    border-color: #ff0000;
  }

  .fb-hover {
    background: #1877f2;
    color: #fff;
    box-shadow: 0 0 15px rgba(24, 119, 242, 0.6);
    border-color: #1877f2;
  }

  .li-hover {
    background: #0a66c2;
    color: #fff;
    box-shadow: 0 0 15px rgba(10, 102, 194, 0.6);
    border-color: #0a66c2;
  }

  .wa-hover {
    background: #25d366;
    border-color: #25d366;
    box-shadow: 0 0 15px rgba(37, 211, 102, 0.5);
    transform: scale(1.15);
  }

  .tw-hover {
    background: #1da1f2;
    border-color: #1da1f2;
    box-shadow: 0 0 15px rgba(29, 161, 242, 0.5);
    transform: scale(1.15);
  }

  .ins-hover {
    background: #e4405f;
    border-color: #e4405f;
    box-shadow: 0 0 15px rgba(228, 64, 95, 0.5);
    transform: scale(1.15);
  }

}
        </style>
        `;
    }
}
customElements.define('main-footer', SpecialFooter);