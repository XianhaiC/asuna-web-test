"use client";

import { useEffect, useState } from "react";
import delay from "delay";

import { toaster, Toaster } from "@/components/chakra/toaster";

import { LayoutMain } from "@/layouts";
import {
  AsunaChatBox,
  AsunaChatSession,
  AsunaLoadingOverview,
  AsunaVRMViewer,
} from "@/components/asuna";

import API from "@/api";

export default function Home() {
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

  const [loading, setLoading] = useState(false);
  const [viewer, setViewer] = useState(null);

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

  async function handleNewChat() {
    // there isn't an existing session to clear out
    if (!sessionID) return;

    setLoading(true);

    setSessionID(null);
    setSessionHistory([]);

    await delay(500);
    toaster.create({
      description: `Started new chat.`,
      type: "info",
    });

    setLoading(false);
  }

  async function handleChat(message) {
    // create a session first if needed
    if (!sessionID) {
      const { data } = await API.chatStart(message);
      const { user_message, assistant_message, session } = data;
      const { session_id } = session;
      setSessionID(session_id);
      setSessions([session, ...sessions]);
      setSessionHistory([...sessionHistory, user_message, assistant_message]);

      await handleChatAudio(assistant_message.content);

      return;
    }

    const { data } = await API.chatMessage(message, sessionID);
    const { user_message, assistant_message } = data;
    setSessionHistory([...sessionHistory, user_message, assistant_message]);

    await handleChatAudio(assistant_message.content);
  }

  async function handleChatAudio(message) {
    const { data } = await API.chatMessageAudio(message);
    const audio = new Audio(URL.createObjectURL(data));
    viewer.model.speak(audio);
  }

  async function handleUpdateSession(sessionIDNew) {
    if (loading || sessionID === sessionIDNew) return;

    setLoading(true);

    const { data } = await API.sessionGet(sessionIDNew);
    const { chat_history, session_name } = data;
    setSessionID(sessionIDNew);
    setSessionHistory(chat_history);

    toaster.create({
      description: `Changed to "${session_name}".`,
      type: "info",
    });

    setLoading(false);
  }

  return (
    <>
      <LayoutMain
        appSettings={appSettings}
        userSettings={userSettings}
        onUpdateAppSettings={handleUpdateAppSettings}
        onUpdateUserSettings={handleUpdateUserSettings}
        sessions={sessions}
        onUpdateSession={handleUpdateSession}
        onNewChat={handleNewChat}>
        {loading && <AsunaLoadingOverview />}
        <AsunaVRMViewer
          avatarID={appSettings.avatar_id}
          onLoaded={(viewer) => setViewer(viewer)}
        />
        {Boolean(viewer) && <AsunaChatBox onChat={handleChat} />}
        {Boolean(viewer) && (
          <AsunaChatSession sessionHistory={sessionHistory} />
        )}
      </LayoutMain>
      <Toaster />
    </>
  );
}
