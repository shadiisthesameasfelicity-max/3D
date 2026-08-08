const manager = new window.WindowManager();
let rot = { 
    x: 0, 
    y: 0 
};



function animate() {
    requestAnimationFrame(animate);
    cube.rotation.x = rot.x;
    cube.rotation.y = rot.y;
    rot.y += 0.003;
    manager.update('rotation', { x: rot.x, y: rot.y });
    renderer.render(scene, camera);
}
animate();

window.addEventListener('resize', () => {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(innerWidth, innerHeight);
});

document.addEventListener('mousemove', e => {
    rot.x = (e.clientY / innerHeight) * -Math.PI;
    rot.y = (e.clientX / innerWidth) * Math.PI;
});

window.addEventListener('storage', e => {
    if (e.key === 'windowStates') {
        const latest = manager.sync();
        rot.x = latest.x;
        rot.y = latest.y;
    }
});
