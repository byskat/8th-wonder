import * as THREE from "three";
import { Text } from "troika-three-text";

// Read the ?t= URL parameter; fall back to a default label
function getTextParam(): string {
  const raw = new URLSearchParams(window.location.search).get("t");
  return raw ? decodeURIComponent(raw) : "Hello AR";
}

export function initScenePipelineModule() {
  const label = getTextParam();

  function initXrScene({
    scene,
    camera,
    renderer,
  }: {
    scene: THREE.Scene;
    camera: THREE.Camera;
    renderer: THREE.WebGLRenderer;
  }) {
    renderer.shadowMap.enabled = true;

    // ── Lighting ──────────────────────────────────────────────────────────────
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);

    const sun = new THREE.DirectionalLight(0xffffff, 0.8);
    sun.position.set(5, 10, 7);
    sun.castShadow = true;
    scene.add(sun);

    // ── 3-D text label ────────────────────────────────────────────────────────
    const textMesh = new Text();
    textMesh.text = label;
    textMesh.fontSize = 0.5;
    textMesh.color = 0xffffff;
    textMesh.outlineWidth = "8%";
    textMesh.outlineColor = 0x000000;
    textMesh.anchorX = "center";
    textMesh.anchorY = "middle";
    textMesh.textAlign = "center";
    // Floating 1 m above the detected floor, centred in front of the user
    textMesh.position.set(0, 1, -1);
    textMesh.castShadow = true;
    scene.add(textMesh);
    textMesh.sync();

    // ── Shadow-receiving floor plane ──────────────────────────────────────────
    const floorGeo = new THREE.PlaneGeometry(2000, 2000);
    floorGeo.rotateX(-Math.PI / 2);
    const floorMat = new THREE.ShadowMaterial({ opacity: 0.4 });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.receiveShadow = true;
    scene.add(floor);

    // Camera must start above y = 0 for SLAM to work
    camera.position.set(0, 2, 2);
  }

  return {
    name: "eighthwonder-scene",

    onStart({ canvas }: { canvas: HTMLCanvasElement }) {
      const { scene, camera, renderer } = XR8.Threejs.xrScene();

      initXrScene({ scene, camera, renderer });

      // Sync XR camera with scene camera
      XR8.XrController.updateCameraProjectionMatrix({
        origin: (camera as THREE.PerspectiveCamera).position,
        facing: (camera as THREE.PerspectiveCamera).quaternion,
      });

      // Tap anywhere to re-centre the AR scene
      canvas.addEventListener(
        "touchstart",
        (e: TouchEvent) => {
          if (e.touches.length === 1) XR8.XrController.recenter();
        },
        true,
      );

      // Prevent accidental scroll / pinch on the canvas
      canvas.addEventListener(
        "touchmove",
        (e: TouchEvent) => {
          e.preventDefault();
        },
        { passive: false },
      );
    },
  };
}
