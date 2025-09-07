// Import the 'Application' class directly from the Spline runtime's URL.
// This is the correct, modern way to handle dependencies.
import { Application } from 'https://unpkg.com/@splinetool/runtime@latest/build/runtime.js';

// --- Spline 3D Scene Setup ---
const canvas = document.getElementById('canvas3d');

// Now, 'Application' is correctly defined within this script's scope.
const app = new Application(canvas); 

// Load the Spline scene
app.load('https://prod.spline.design/NHwDrbNQ7TUReMKY/scene.splinecode')
    .then(() => {
        console.log('Spline scene loaded successfully.');
    })
    .catch((error) => {
        console.error('An error occurred while loading the Spline scene:', error);
    });


// --- GSAP Content Animations ---
gsap.registerPlugin(ScrollTrigger);

// Animate each content section as it comes into view
document.querySelectorAll('.content-section').forEach(section => {
    gsap.to(section, {
        scrollTrigger: {
            trigger: section,
            start: "top 70%",
            end: "bottom 90%",
            toggleActions: "play none none reverse",
        },
        opacity: 1,
        y: 0,
        duration: 1,
        ease: "power2.out",
    });
});

// A simple subtle animation for the hero text for a bit of life
gsap.from(".hero-content", {
    opacity: 0,
    y: 20,
    duration: 1.5,
    delay: 0.5
});