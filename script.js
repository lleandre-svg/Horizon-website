// Wait until the webpage has completely loaded
document.addEventListener("DOMContentLoaded", function () {

    // 1. Welcome message in the browser console
    console.log("Welcome to Horizon-website!");

    // 2. Random image selection
    const images = [
        "horizon1.png",
        "horizon2.png"
    ];

    const randomImage = document.querySelectorAll(".figure-image");

    // Select a random image
    function changeRandomImage() {

        const randomIndex = Math.floor(Math.random() * images.length);

        const selectedImage = images[randomIndex];

        // Find the first image on the page
        if (randomImage.length > 0) {

            randomImage[0].src = selectedImage;

            randomImage[0].alt = "Random Horizon website landscape image";

            // Display image information
            const imageSrc = document.getElementById("randomImageSrc");
            const imageWidth = document.getElementById("randomImageWidth");

            if (imageSrc) {
                imageSrc.textContent = selectedImage;
            }

            if (imageWidth) {
                imageWidth.textContent = randomImage[0].clientWidth + " pixels";
            }
        }
    }

    // 3. Update image information when the window changes size
    function updateImageInformation() {

        if (randomImage.length > 0) {

            const imageWidth = document.getElementById("randomImageWidth");

            if (imageWidth) {
                imageWidth.textContent = randomImage[0].clientWidth + " pixels";
            }
        }
    }

    // 4. Run the random image function when the page loads
    changeRandomImage();

    // 5. Update the image dimensions when the browser is resized
    window.addEventListener("resize", updateImageInformation);

    // 6. Display a message when the user clicks a navigation link
    const navigationLinks = document.querySelectorAll("nav a");

    navigationLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            console.log("You selected: " + link.textContent);

        });

    });

});
