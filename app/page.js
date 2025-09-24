"use client";

import { useEffect, useState } from "react";

import { LayoutMain } from "@/layouts";
import {
  AsunaChatBox,
  AsunaChatSession,
  AsunaVRMViewer,
} from "@/components/asuna";

import API from "@/api";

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

  const [sessions, setSessions] = useState([]);
  const [sessionID, setSessionID] = useState(null);
  const [sessionHistory, setSessionHistory] = useState([]);

  useEffect(() => {
    async function initialize() {
      // get all chat sessions
      const { data } = await API.chatSessions();
      setSessions(data.sessions);
    }

    initialize();
  }, []);

  function handleNewChat() {
    // there isn't an existing session to clear out
    if (!sessionID) return;
  }

  async function handleChat(message) {
    // create a session first if needed
    if (!sessionID) {
      const { data } = await API.chatStart(message);

      const { user_message, assistant_message, session } = data;
      const { session_id } = session;

      setSessionID(session_id);
      setSessions([...sessions, session]);
      setSessionHistory([...sessionHistory, user_message, assistant_message]);

      return;
    }

    const { data } = await API.chatMessage(message, sessionID);
    const { user_message, assistant_message } = data;
    setSessionHistory([...sessionHistory, user_message, assistant_message]);
  }

  return (
    <LayoutMain
      appSettings={appSettings}
      userSettings={userSettings}
      onUpdateAppSettings={handleUpdateAppSettings}
      onUpdateUserSettings={handleUpdateUserSettings}
      sessions={sessions}
      onNewChat={handleNewChat}>
      <AsunaVRMViewer
        avatarID={appSettings.avatar_id}
        onLoaded={() => setReady(true)}
      />
      {ready && <AsunaChatBox onChat={handleChat} />}
      {ready && <AsunaChatSession sessionHistory={sessionHistory} />}
    </LayoutMain>
  );
}
