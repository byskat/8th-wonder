// Ambient module declaration for troika-three-text (package ships no .d.ts)
declare module "troika-three-text" {
  import * as THREE from "three";

  export class Text extends THREE.Mesh {
    text: string;
    fontSize: number;
    color: number | string;
    outlineWidth: number | string;
    outlineColor: number | string;
    anchorX: number | string;
    anchorY: number | string;
    textAlign: "left" | "right" | "center" | "justify";
    castShadow: boolean;
    sync(callback?: () => void): void;
    dispose(): void;
  }
}
