import "./style.css";
import * as THREE from "three";
import { initScenePipelineModule } from "./scene";

// XR8.Threejs needs THREE to be on the window object
window.THREE = THREE;

function onXrLoaded() {
  const canvas = document.getElementById("camerafeed") as HTMLCanvasElement;

  XR8.addCameraPipelineModules([
    // ── Core 8th Wall modules ────────────────────────────────────────────────
    XR8.GlTextureRenderer.pipelineModule(), // Draws the camera feed
    XR8.Threejs.pipelineModule(), // Creates the three.js AR scene
    XR8.XrController.pipelineModule(), // SLAM 6-DoF tracking

    // ── XRExtras UI modules ──────────────────────────────────────────────────
    LandingPage.pipelineModule(), // Unsupported-browser splash
    XRExtras.FullWindowCanvas.pipelineModule(), // Stretch canvas to viewport
    XRExtras.Loading.pipelineModule(), // Loading spinner
    XRExtras.RuntimeError.pipelineModule(), // Error overlay

    // ── App scene ────────────────────────────────────────────────────────────
    initScenePipelineModule(),
  ]);

  XR8.run({ canvas });
}

// The engine fires 'xrloaded' once its script tag has finished loading
if (window.XR8) {
  onXrLoaded();
} else {
  window.addEventListener("xrloaded", onXrLoaded);
}
