import { CAMERA_DISTANCE, MIN_ZOOM } from "./config";
import { createBeam } from "./beam";
import { attachGestures } from "./gestures";
import { createHomePin } from "./pin";
import { createPlanet } from "./planet";
import { createSatellites } from "./satellites";
import { createStars } from "./stars";
const noop = () => undefined;
const disposeScene = (THREE, scene) => {
    scene.traverse((object) => {
        if (!(object instanceof THREE.Mesh || object instanceof THREE.Sprite || object instanceof THREE.Points || object instanceof THREE.Line))
            return;
        if (!(object instanceof THREE.Sprite))
            object.geometry.dispose();
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        for (const material of materials) {
            if ("map" in material && material.map instanceof THREE.Texture)
                material.map.dispose();
            material.dispose();
        }
    });
};
export async function mountEarth(el, options, isCancelled) {
    const { home, stations, state, onSelect, onReady } = options;
    const THREE = await import("three");
    if (isCancelled())
        return noop;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    const canvas = renderer.domElement;
    Object.assign(canvas.style, { position: "absolute", inset: "0", width: "100%", height: "100%", touchAction: "pan-y" });
    el.appendChild(canvas);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 50);
    camera.position.z = CAMERA_DISTANCE;
    const planet = createPlanet(THREE, scene, renderer, isCancelled);
    const { earth } = planet;
    const pin = createHomePin(THREE, earth, scene, home);
    const satellites = createSatellites(THREE, scene, stations, isCancelled);
    const beam = createBeam(THREE, scene);
    createStars(THREE, scene);
    const homeYaw = ((-90 - home.lon) * Math.PI) / 180;
    const homePitch = (home.lat * Math.PI) / 180;
    earth.rotation.set(homePitch, homeYaw, 0);
    const gestures = attachGestures(THREE, { canvas, camera, earth, state, satellites: satellites.sprites, onSelect });
    const resize = new ResizeObserver(() => {
        const width = Math.max(1, el.clientWidth);
        const height = Math.max(1, el.clientHeight);
        renderer.setSize(width, height, false);
        camera.aspect = width / height;
        camera.updateProjectionMatrix();
    });
    resize.observe(el);
    let time = 0;
    let previous = 0;
    let sent = 0;
    let lastSelected = state.selected;
    const from = new THREE.Vector3();
    const aimHome = () => {
        const yaw = homeYaw + Math.round((earth.rotation.y - homeYaw) / (Math.PI * 2)) * Math.PI * 2;
        earth.rotation.y += (yaw - earth.rotation.y) * 0.08;
        earth.rotation.x += (homePitch - earth.rotation.x) * 0.08;
        return Math.abs(yaw - earth.rotation.y) >= 0.01;
    };
    const render = (stamp) => {
        const delta = Math.min((stamp - previous) / 1000, 0.05);
        previous = stamp;
        if (!still)
            time += delta;
        if (lastSelected !== state.selected) {
            lastSelected = state.selected;
            sent = 0;
        }
        sent = still ? 1 : Math.min(sent + delta * 1.2, 1);
        if (state.aim) {
            if (!aimHome()) {
                state.aim = false;
                gestures.idle = 0;
            }
        }
        else if (gestures.pointers.size === 0 && !still && state.zoom === MIN_ZOOM) {
            gestures.idle += delta;
            if (gestures.idle > 4)
                earth.rotation.y += delta * 0.12;
        }
        satellites.update(time, state.selected);
        const target = satellites.sprites.find((s) => s.userData.name === state.selected) ?? satellites.sprites[0];
        earth.updateMatrixWorld();
        from.copy(pin.surface).applyMatrix4(earth.matrixWorld);
        beam.update({ from, target: target.position, sent, time, still });
        pin.update({ from, wave: (time * 0.8) % 1, zoom: camera.zoom });
        planet.syncSun();
        if (!still)
            planet.drift(delta);
        if (camera.zoom !== state.zoom) {
            const next = camera.zoom + (state.zoom - camera.zoom) * (still ? 1 : 0.14);
            camera.zoom = Math.abs(next - state.zoom) < 0.002 ? state.zoom : next;
            camera.updateProjectionMatrix();
        }
        renderer.render(scene, camera);
    };
    const view = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? render : null));
    view.observe(el);
    onReady();
    void planet.upgrade();
    return () => {
        view.disconnect();
        resize.disconnect();
        renderer.setAnimationLoop(null);
        gestures.detach();
        disposeScene(THREE, scene);
        pin.dispose();
        planet.dispose();
        renderer.dispose();
        renderer.forceContextLoss();
        canvas.remove();
    };
}
