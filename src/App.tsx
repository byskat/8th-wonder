import * as THREE from "three";
import { useEffect, useState } from "react";
import { initScenePipelineModule } from "./scene";

type ArState = "loading" | "ready";

export function App() {
	const [arState, setArState] = useState<ArState>("loading");

	useEffect(() => {
		const canvas = document.getElementById("camerafeed") as HTMLCanvasElement;

		function startXr() {
			globalThis.THREE = THREE;

			XR8.addCameraPipelineModules([
				XR8.GlTextureRenderer.pipelineModule(),
				XR8.Threejs.pipelineModule(),
				XR8.XrController.pipelineModule(),
				XRExtras.FullWindowCanvas.pipelineModule(),
				XRExtras.RuntimeError.pipelineModule(),
				initScenePipelineModule(),
			]);

			XR8.run({
				canvas,
				allowedDevices: XR8.XrConfig.device().MOBILE_AND_HEADSETS,
				sessionConfiguration: {
					disableXrTablet: true,
					defaultEnvironment: { disabled: true },
				},
			});
			setArState("ready");
		}

		if (globalThis.XR8) {
			startXr();
		} else {
			globalThis.addEventListener("xrloaded", startXr, { once: true });
		}
	}, []);

	// XRExtras.Loading is removed — render a lightweight custom overlay while AR initialises
	if (arState === "loading") {
		return (
			<div className="fixed inset-0 flex items-center justify-center bg-black">
				<p className="text-white text-sm tracking-wide animate-pulse">
					Starting AR…
				</p>
			</div>
		);
	}

	return (
		<div className="fixed inset-0 pointer-events-none">
			{/* Recenter button — bottom-centre, interactive */}
			<div className="absolute bottom-8 inset-x-0 flex justify-center pointer-events-auto">
				<button
					type="button"
					onClick={() => XR8.XrController.recenter()}
					className="px-6 py-3 rounded-full bg-black/50 text-white text-sm font-medium backdrop-blur-sm active:scale-95 transition-transform"
				>
					Recenter
				</button>
			</div>
		</div>
	);
}
