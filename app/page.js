"use client";

import { useState } from "react";

import { LayoutMain } from "@/layouts";
import {
  AsunaChatBox,
  AsunaChatHistory,
  AsunaVRMViewer,
} from "@/components/asuna";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <LayoutMain>
      <AsunaVRMViewer onLoaded={() => setReady(true)} />
      {ready && <AsunaChatBox />}
      {ready && <AsunaChatHistory />}
    </LayoutMain>
  );
}
