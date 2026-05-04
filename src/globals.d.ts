import type * as THREE_NS from "three";

// ─── 8th Wall globals injected by CDN scripts ────────────────────────────────
// Local helper types (not global — used only inside declare global below)
type XrScene = {
  scene: THREE_NS.Scene;
  camera: THREE_NS.Camera;
  renderer: THREE_NS.WebGLRenderer;
};

type XrPipelineModule = {
  name: string;
  onStart?: (args: { canvas: HTMLCanvasElement }) => void;
  [key: string]: unknown;
};

declare global {
  // eslint-disable-next-line no-var
  var XR8: {
    addCameraPipelineModules(modules: XrPipelineModule[]): void;
    run(options: { canvas: HTMLCanvasElement }): void;
    Threejs: {
      pipelineModule(): XrPipelineModule;
      xrScene(): XrScene;
    };
    GlTextureRenderer: { pipelineModule(): XrPipelineModule };
    XrController: {
      pipelineModule(): XrPipelineModule;
      updateCameraProjectionMatrix(opts: {
        origin: THREE_NS.Vector3;
        facing: THREE_NS.Quaternion;
      }): void;
      recenter(): void;
    };
  };

  // eslint-disable-next-line no-var
  var XRExtras: {
    FullWindowCanvas: { pipelineModule(): XrPipelineModule };
    Loading: { pipelineModule(): XrPipelineModule };
    RuntimeError: { pipelineModule(): XrPipelineModule };
  };

  // eslint-disable-next-line no-var
  var LandingPage: {
    pipelineModule(): XrPipelineModule;
  };

  // XR8.Threejs requires THREE to be on the global scope
  // eslint-disable-next-line no-var
  var THREE: typeof THREE_NS;

  interface Window {
    THREE: typeof THREE_NS;
    XR8: typeof XR8;
  }
}
