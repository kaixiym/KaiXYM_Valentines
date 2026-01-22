const images = [
    './assets/MachoCat/image-1.png',
    './assets/MachoCat/image-2.png',
    './assets/MachoCat/image-3.png',
    './assets/MachoCat/image-4.png',
    './assets/MachoCat/image-5.png'
];

const imageContent = document.querySelector('.image-content');
const mainButton = document.getElementById('main-button');
const finalMessage = document.querySelector('.final-message');

let currentIndex = 0;

function updateImage() {
    imageContent.style.opacity = 0;

    const img = new Image();
    img.src = images[currentIndex];

    img.onload = () => {
        imageContent.style.backgroundImage = `url('${images[currentIndex]}')`;
        imageContent.style.opacity = 1;
    };
}

// Show first image on load
updateImage();

mainButton.addEventListener('click', () => {
    currentIndex++;
    if (currentIndex < images.length) {
        updateImage();
    }

    if (currentIndex === images.length - 1) {
        mainButton.style.display = 'none';
        finalMessage.style.display = 'block';
    }
});
