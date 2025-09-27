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
  const [loading, setLoading] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [appSettings, setAppSettings] = useState({});
  const [userSettings, setUserSettings] = useState({});
  const [sessions, setSessions] = useState([]);
  const [sessionID, setSessionID] = useState(null);
  const [sessionHistory, setSessionHistory] = useState([]);
  const [chatText, setChatText] = useState(null);
  const [chatAudio, setChatAudio] = useState(null);
  const [chatAudioStop, setChatAudioStop] = useState(false);

  useEffect(() => {
    async function initialize() {
      // get all chat sessions
      const { data: dataChat } = await API.chatSessions();
      setSessions(dataChat.sessions);

      const { data: dataUser } = await API.userSettingsGet();
      const { profile: userSettings, settings: appSettings } = dataUser;

      setUserSettings({
        email: userSettings.email,
        display_name: userSettings.display_name,
        ["notifications.updates"]: userSettings.notifications_updates ?? false,
        ["notifications.promotions"]:
          userSettings.notifications_promotions ?? false,
      });

      setAppSettings({
        avatar_id: appSettings.avatar_id,
        background_color: appSettings.background_color,
        color_scheme: appSettings.color_scheme,
        custom_background_url: appSettings.custom_background_url,
        language: appSettings.language,
        model_id: appSettings.model_id,
        voice_id: appSettings.voice_id,
      });
    }

    initialize();
  }, []);

  async function handleUpdateAppSettings(
    appSettingsNew,
    message,
    onFinish = () => {}
  ) {
    const avatar_id = appSettingsNew.avatar_id;
    const voice_id = appSettingsNew.voice_id;
    const model_id = appSettingsNew.model_id;
    const background_color = appSettingsNew.background_color;
    const background_file = appSettingsNew.background_file;

    let custom_background_url = undefined;
    if (background_file) {
      const { data: dataBg } = await API.backgroundUpload(background_file);
      const { custom_background_url: customBackgroundURL } = dataBg;
      custom_background_url = customBackgroundURL;
    }

    const updateData = Object.fromEntries(
      Object.entries({
        avatar_id,
        voice_id,
        model_id,
        background_color,
        custom_background_url,
      }).filter(([_, v]) => v !== undefined)
    );

    const { data, error } = await API.userSettingsUpdate(updateData);

    setAppSettings({
      ...appSettings,
      ...appSettingsNew,
    });

    if (message) {
      toaster.create({
        description: message,
        type: "info",
      });
    }

    onFinish();
  }

  async function handleUpdateUserSettings(userSettingsNew) {
    const display_name = userSettingsNew.display_name;
    const notifications_updates = userSettingsNew["notifications.updates"];
    const notifications_promotions =
      userSettingsNew["notifications.promotions"];

    const { data, error } = await API.userSettingsUpdate({
      display_name,
      notifications_updates,
      notifications_promotions,
    });

    setUserSettings({
      ...userSettings,
      ...userSettingsNew,
    });
  }

  async function handleNewChat() {
    // there isn't an existing session to clear out
    if (!sessionID) return;

    setLoading(true);

    setSessionID(null);
    setSessionHistory([]);
    setChatText(null);

    await delay(500);
    toaster.create({
      description: "Started new chat.",
      type: "info",
    });

    setLoading(false);
  }

  async function handleChat(message) {
    // create a session first if needed
    if (!sessionID) {
      const { data } = await API.chatStart(message, {
        avatar_id: appSettings.avatar_id,
        model_id: appSettings.model_id,
      });
      const { user_message, assistant_message, session } = data;
      const { id } = session;
      setSessionID(id);
      setSessions([{ ...session, animate_text: true }, ...sessions]);
      setSessionHistory([...sessionHistory, user_message, assistant_message]);

      await handleChatAudio(assistant_message.content);

      return;
    }

    const { data } = await API.chatMessage(message, sessionID, {
      avatar_id: appSettings.avatar_id,
      model_id: appSettings.model_id,
    });
    const { user_message, assistant_message } = data;
    setSessionHistory([...sessionHistory, user_message, assistant_message]);

    setChatText(assistant_message.content);

    await handleChatAudio(assistant_message.content);
  }

  async function handleChatAudio(message) {
    const { data } = await API.chatMessageAudio(message, appSettings.voice_id);
    const audio = new Audio(URL.createObjectURL(data));
    setChatAudio(audio);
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

  function handleOnAudioPlay() {
    if (chatAudio) {
      viewer.model.speak(chatAudio);
      setChatAudioStop(false);
    }
  }

  function handleOnAudioStop() {
    viewer.model.stop();
    setChatAudioStop(true);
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
          avatarID={"asuna"}
          onLoaded={(_viewer) => setViewer(_viewer)}
        />
        {Boolean(viewer) && (
          <AsunaChatBox
            text={chatText}
            onChat={handleChat}
            audioStop={chatAudioStop}
            onAudioPlay={handleOnAudioPlay}
            onAudioStop={handleOnAudioStop}
          />
        )}
        {Boolean(viewer) && (
          <AsunaChatSession sessionHistory={sessionHistory} />
        )}
      </LayoutMain>
      <Toaster />
    </>
  );
}
