document.addEventListener("DOMContentLoaded", function () {

    // Sayfa açılış animasyonu
    document.body.style.opacity = "0";

    setTimeout(() => {
        document.body.style.transition = "0.8s";
        document.body.style.opacity = "1";
    }, 100);

    // Galeri fotoğraflarına tıklama efekti
    const images = document.querySelectorAll(".gallery img");

    images.forEach(image => {
        image.addEventListener("click", () => {
            image.classList.toggle("active");
        });
    });

});