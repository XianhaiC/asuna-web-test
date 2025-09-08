import { useContext, useCallback } from "react";

import ThreeJSViewerContext from "@/threejs/ThreeJSViewerContext";

const AVATAR_VRM_URL = "/vrm/default_female.vrm";

export default function AsunaVRMViewer({ onLoaded = () => {} }) {
  const { viewer } = useContext(ThreeJSViewerContext);

  const canvasRef = useCallback(
    async (canvas) => {
      if (!canvas) {
        return;
      }

      viewer.setup(canvas);

      await viewer.loadVRM(AVATAR_VRM_URL);

      onLoaded(viewer);

      canvas.addEventListener("dragover", function (event) {
        event.preventDefault();
      });

      canvas.addEventListener("drop", function (event) {
        event.preventDefault();
      });

      canvas.addEventListener("resize", function (event) {
        event.preventDefault();
      });
    },
    [viewer]
  );

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100dvw", height: "100dvh", zIndex: "1" }}
    />
  );
}
