// 1. PROJECT DATA
const PROJECTS = [
    { title: "Virtual Production", desc: "Crafting 100% cinematic experiences with rendered characters and objects." },
    { title: "Interconnected Reality", desc: "Merging Mechanical Engineering precision with raw creative visualization." },
    { title: "Storyline Archives", desc: "Engaging narratives built through immersive 3D motion and VFX." }
];

// 2. THREE.JS (Floating VFX Objects)
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.querySelector('#vfx-canvas'), alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

// Floating Geometry
const geometry = new THREE.IcosahedronGeometry(1, 1);
const objects = [];
for(let i=0; i<20; i++) {
    const material = new THREE.MeshBasicMaterial({ 
        color: i % 2 === 0 ? 0x50C878 : 0x004488, 
        wireframe: true, transparent: true, opacity: 0.2 
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set((Math.random()-0.5)*30, (Math.random()-0.5)*30, (Math.random()-0.5)*10);
    scene.add(mesh);
    objects.push(mesh);
}
camera.position.z = 10;

function animate() {
    requestAnimationFrame(animate);
    objects.forEach((obj, i) => {
        obj.rotation.x += 0.002;
        obj.rotation.y += 0.002;
        obj.position.y += Math.sin(Date.now() * 0.001 + i) * 0.005;
    });
    renderer.render(scene, camera);
}
animate();

// 3. TYPEWRITER EFFECT
const typewriter = new Typewriter('#typewriter', { delay: 35 });
typewriter
    .typeString('I am <span style="color:#50C878">Ashish Singh Thakur</span>, a Pseudo Mechanical Engineer.')
    .pauseFor(500)
    .typeString('<br>I bridge the gap between heavy engineering and pure <span style="color:#50C878">Creativity</span>.')
    .pauseFor(500)
    .typeString('<br>My dream is to become a <span style="color:#50C878">Virtual Production Artist</span>, using cinematic rendered characters to tell stories that grip the soul.')
    .start();

// 4. LOADER & INITIALIZATION
window.addEventListener('load', () => {
    // Inject Projects
    const grid = document.getElementById('project-grid');
    grid.innerHTML = PROJECTS.map(p => `
        <div class="work-card">
            <h3>${p.title}</h3>
            <p>${p.desc}</p>
            <div style="margin-top:20px; font-size:12px; color:#50C878; letter-spacing:2px;">EXPLORE ARCHIVE</div>
        </div>
    `).join('');

    // Force hide loader
    const tl = gsap.timeline();
    tl.to('.loader-bar', { width: '100%', duration: 1 })
      .to('.loader', { opacity: 0, duration: 1, onComplete: () => {
          document.getElementById('loader').style.display = 'none';
      }});
});