// Three.js Background Animation - Soft Floating Petals/Orbs
const initThreeJS = () => {
    const container = document.getElementById('canvas-container');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    container.appendChild(renderer.domElement);

    // Create soft circles (Petals/Bokeh)
    const geometry = new THREE.CircleGeometry(0.5, 32);
    const material = new THREE.MeshBasicMaterial({
        color: 0xd4af37, // Gold
        transparent: true,
        opacity: 0.15,
        side: THREE.DoubleSide
    });

    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        const mesh = new THREE.Mesh(geometry, material);

        // Random positions
        mesh.position.x = (Math.random() - 0.5) * 20;
        mesh.position.y = (Math.random() - 0.5) * 20;
        mesh.position.z = (Math.random() - 0.5) * 10;

        // Random scale
        const scale = Math.random() * 0.5 + 0.2;
        mesh.scale.set(scale, scale, scale);

        // Random rotation
        mesh.rotation.x = Math.random() * Math.PI;
        mesh.rotation.y = Math.random() * Math.PI;

        // Custom properties for animation
        mesh.userData = {
            speedY: Math.random() * 0.005 + 0.002,
            speedRot: Math.random() * 0.01,
            wobble: Math.random() * 0.02
        };

        scene.add(mesh);
        particles.push(mesh);
    }

    camera.position.z = 5;

    // Mouse interaction for particles
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    document.addEventListener('mousemove', (event) => {
        mouseX = (event.clientX - windowHalfX);
        mouseY = (event.clientY - windowHalfY);
    });

    // Animation Loop
    const animate = () => {
        requestAnimationFrame(animate);

        targetX = mouseX * 0.001;
        targetY = mouseY * 0.001;

        particles.forEach(mesh => {
            // Float upwards slowly
            mesh.position.y += mesh.userData.speedY;

            // Gentle rotation
            mesh.rotation.x += mesh.userData.speedRot;
            mesh.rotation.z += mesh.userData.speedRot;

            // Mouse interaction - slight sway
            mesh.position.x += (targetX - mesh.position.x) * 0.01 * mesh.userData.wobble * 10;
            mesh.position.y += (-targetY - mesh.position.y) * 0.01 * mesh.userData.wobble * 10;

            // Reset if goes too high
            if (mesh.position.y > 10) {
                mesh.position.y = -10;
                mesh.position.x = (Math.random() - 0.5) * 20;
            }
        });

        renderer.render(scene, camera);
    };

    animate();

    // Resize handling
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
};

// GSAP Animations - Elegant & Slow
const initAnimations = () => {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Text Reveal
    const tl = gsap.timeline();

    tl.from('.script-text', {
        y: 20,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    })
        .from('.reveal-text', {
            y: 50,
            opacity: 0,
            duration: 1.5,
            ease: 'power2.out'
        }, "-=0.8")
        .from('.hero-subtitle', {
            y: 20,
            opacity: 0,
            duration: 1,
            ease: 'power2.out'
        }, "-=1");

    // Gallery Images Parallax/Fade
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
            },
            y: 50,
            opacity: 0,
            duration: 1.2,
            delay: i * 0.2,
            ease: 'power3.out'
        });
    });

    // Service Cards Stagger
    gsap.from('.card-elegant', {
        scrollTrigger: {
            trigger: '.services',
            start: 'top 75%',
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: 'power2.out'
    });

    // Contact Section Slide
    gsap.from('.contact-wrapper', {
        scrollTrigger: {
            trigger: '.contact',
            start: 'top 80%',
        },
        y: 60,
        opacity: 0,
        duration: 1.2,
        ease: 'power3.out'
    });
};

// Custom Cursor Logic
const initCursor = () => {
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorOutline = document.querySelector('.cursor-outline');

    window.addEventListener('mousemove', (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        cursorOutline.animate({
            left: `${posX}px`,
            top: `${posY}px`
        }, { duration: 500, fill: "forwards" });
    });

    const hoverables = document.querySelectorAll('a, button, .gallery-item, .card-elegant, input, textarea');

    hoverables.forEach(el => {
        el.addEventListener('mouseenter', () => {
            document.body.classList.add('hovering');
        });
        el.addEventListener('mouseleave', () => {
            document.body.classList.remove('hovering');
        });
    });
};

document.addEventListener('DOMContentLoaded', () => {
    initThreeJS();
    initAnimations();
    initCursor();
});
