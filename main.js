function showMessage() {
            alert("Hello! Welcome to my website!");
        }

        function toggleSearch() {
    document.getElementById("searchBox")
        .classList.toggle("active");
        }

        let index = 0;

        const slides = document.getElementById("slides");
        const dots = document.querySelectorAll(".dot");
        const total = dots.length;

        function showSlide() {
            slides.style.transform =
                `translateX(-${index * 100}%)`;

            dots.forEach(dot => dot.classList.remove("active"));
            dots[index].classList.add("active");
        }

        function changeSlide(step) {
            index = (index + step + total) % total;
            showSlide();
        }

        function currentSlide(number) {
            index = number;
            showSlide();
        }

        // Tự động chuyển ảnh sau 3 giây
        setInterval(() => {
            changeSlide(1);
        }, 3000);