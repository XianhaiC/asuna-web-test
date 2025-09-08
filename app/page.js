"use client";

import { LayoutMain } from "@/layouts";
import { AsunaVRMViewer } from "@/components/asuna";

export default function Home() {
  return (
    <LayoutMain>
      <AsunaVRMViewer onLoaded={() => {}} />
    </LayoutMain>
  );
}
