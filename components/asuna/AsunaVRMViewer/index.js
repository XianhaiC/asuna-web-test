import { useContext, useCallback } from "react";

import ThreeJSViewerContext from "@/threejs/ThreeJSViewerContext";
import { Avatars } from "@/common/constants";

export default function AsunaVRMViewer({ avatarID, onLoaded = () => {} }) {
  const { viewer } = useContext(ThreeJSViewerContext);

  const canvasRef = useCallback(
    async (canvas) => {
      if (!canvas) {
        return;
      }

      viewer.setup(canvas);

      // TODO: fetch the VRM file
      const avatar = Avatars.find((avatar) => avatar.avatar_id === avatarID);

      if (!avatar) return;

      await viewer.loadVRM(avatar.vrm_url);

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
    [viewer, avatarID]
  );

  return (
    <canvas
      ref={canvasRef}
      style={{ width: "100dvw", height: "100dvh", zIndex: "1" }}
    />
  );
}
