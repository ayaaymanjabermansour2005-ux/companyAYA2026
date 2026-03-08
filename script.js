        const navbar = document.querySelector(".navbar");
        const toggler = document.querySelector(".navbar-toggler");
        const menu = document.querySelector("#mainNav");
        const sections = document.querySelectorAll("section");

        // Scroll effect
        window.addEventListener("scroll", function () {
          if (window.scrollY > 50) navbar.classList.add("scrolled");
          else navbar.classList.remove("scrolled");
        });

        // Smooth scroll & active link
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.addEventListener("click", function (e) {
            const target = document.querySelector(this.getAttribute("href"));
            if (target) {
              e.preventDefault();
              window.scrollTo({
                top: target.offsetTop - 80,
                behavior: "smooth",
              });
            }
          });
        });

        // Active link on scroll
        window.addEventListener("scroll", function () {
          let current = "";
          sections.forEach((section) => {
            if (window.scrollY >= section.offsetTop - 120) {
              current = section.getAttribute("id");
            }
          });
          document.querySelectorAll(".nav-link").forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href") === "#" + current) {
              link.classList.add("active");
            }
          });
        });

        // Hamburger toggle animation
        menu.addEventListener("show.bs.collapse", () =>
          toggler.classList.add("active"),
        );
        menu.addEventListener("hide.bs.collapse", () =>
          toggler.classList.remove("active"),
        );

        // Close menu on link click (mobile)
        document.querySelectorAll(".nav-link").forEach((link) => {
          link.addEventListener("click", () => {
            if (menu.classList.contains("show"))
              new bootstrap.Collapse(menu).toggle();
          });
        });
