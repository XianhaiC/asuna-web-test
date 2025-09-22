"use client";

import { useState } from "react";

import { LayoutMain } from "@/layouts";
import {
  AsunaChatBox,
  AsunaChatSession,
  AsunaVRMViewer,
} from "@/components/asuna";

export default function Home() {
  const [ready, setReady] = useState(false);

  const [appSettings, setAppSettings] = useState({
    avatar_id: "default_female",
    background_color_id: "default",
    background_file: null,
    model_id: "llama-4-maverick-17b",
  });

  const [userSettings, setUserSettigs] = useState({
    email: "eric@asuna.ai",
    display_name: "Eric Liu",
    profile_pic_url: "/mock/avatar.jpg",
    "notifications.updates": true,
    "notifications.promotions": false,
  });

  function handleUpdateAppSettings(appSettingsNew) {
    setAppSettings({
      ...appSettings,
      ...appSettingsNew,
    });
  }

  function handleUpdateUserSettings(userSettingsNew) {
    setUserSettigs({
      ...userSettings,
      ...userSettingsNew,
    });
  }

  console.log(userSettings);

  return (
    <LayoutMain
      appSettings={appSettings}
      userSettings={userSettings}
      onUpdateAppSettings={handleUpdateAppSettings}
      onUpdateUserSettings={handleUpdateUserSettings}>
      <AsunaVRMViewer
        avatarID={appSettings.avatar_id}
        onLoaded={() => setReady(true)}
      />
      {ready && <AsunaChatBox />}
      {ready && <AsunaChatSession />}
    </LayoutMain>
  );
}
