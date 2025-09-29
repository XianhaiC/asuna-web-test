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
import { useAsunaLanguage } from "@/contexts/AsunaLanguage";

export default function Home() {
  const { t, setLanguage } = useAsunaLanguage();

  const [loading, setLoading] = useState(false);
  const [viewer, setViewer] = useState(null);
  const [appSettings, setAppSettings] = useState({});
  const [userSettings, setUserSettings] = useState({});
  const [sessions, setSessions] = useState([]);
  const [sessionID, setSessionID] = useState(null);
  const [sessionHistory, setSessionHistory] = useState([]);
  const [chatText, setChatText] = useState(null);
  const [chatAudio, setChatAudio] = useState(null);
  const [chatAudioStop, setChatAudioStop] = useState(true);

  useEffect(() => {
    async function initialize() {
      const results = await Promise.all([
        API.chatSessions(),
        API.userSettingsGet(),
      ]);

      if (results[0].error || results[1].error) {
        return handleGenericError();
      }

      const { data: dataChat } = results[0];
      setSessions(dataChat.sessions);

      const { data: dataUser } = results[1];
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
      console.log(appSettings.language);
      setLanguage(appSettings.language);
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
    const language = appSettingsNew.language;

    let custom_background_url = null;
    if (background_file) {
      const { data: dataBg, error: errorBg } = await API.backgroundUpload(
        background_file
      );

      if (errorBg) {
        handleGenericError();
      }

      if (dataBg) {
        const { custom_background_url: customBackgroundURL } = dataBg;
        custom_background_url = customBackgroundURL;
      }
    }

    const updateData = Object.fromEntries(
      Object.entries({
        avatar_id,
        voice_id,
        model_id,
        background_color,
        custom_background_url,
        language,
      }).filter(([_, v]) => v !== undefined)
    );

    const { data, error } = await API.userSettingsUpdate(updateData);

    if (error) {
      return handleGenericError();
    }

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

    if (language) {
      setLanguage(language);
    }

    onFinish();
  }

  async function handleUpdateUserSettings(
    userSettingsNew,
    message,
    onFinish = () => {}
  ) {
    const display_name = userSettingsNew.display_name;
    const notifications_updates = userSettingsNew["notifications.updates"];
    const notifications_promotions =
      userSettingsNew["notifications.promotions"];

    const { data, error } = await API.userSettingsUpdate({
      display_name,
      notifications_updates,
      notifications_promotions,
    });

    if (error) {
      return handleGenericError();
    }

    if (message) {
      toaster.create({
        description: message,
        type: "info",
      });
    }

    setUserSettings({
      ...userSettings,
      ...userSettingsNew,
    });

    onFinish();
  }

  async function handleNewChat() {
    // there isn't an existing session to clear out
    if (!sessionID) return;

    setLoading(true);

    setSessionID(null);
    setSessionHistory([]);
    setChatText(null);

    if (chatAudio) {
      viewer.model.stop();
      setChatAudio(null);
      setChatAudioStop(true);
    }

    await delay(500);
    toaster.create({
      description: t("toast_started_new_chat"),
      type: "info",
    });

    setLoading(false);
  }

  async function handleChat(message) {
    // create a session first if needed
    if (!sessionID) {
      const { data, error: errorChatStart } = await API.chatStart(message, {
        avatar_id: appSettings.avatar_id,
        model_id: appSettings.model_id,
      });

      if (errorChatStart) {
        return handleGenericError();
      }

      const { user_message, assistant_message, session } = data;
      const { id } = session;
      setSessionID(id);
      setSessions([{ ...session, animate_text: true }, ...sessions]);
      setSessionHistory([...sessionHistory, user_message, assistant_message]);
      await handleChatAudio(assistant_message.content);
      setChatText(assistant_message.content);
      return;
    }

    const { data, error: errorChatMessage } = await API.chatMessage(
      message,
      sessionID,
      {
        avatar_id: appSettings.avatar_id,
        model_id: appSettings.model_id,
      }
    );

    if (errorChatMessage) {
      return handleGenericError();
    }

    const { user_message, assistant_message } = data;
    setSessionHistory([...sessionHistory, user_message, assistant_message]);
    await handleChatAudio(assistant_message.content);
    setChatText(assistant_message.content);
    return;
  }

  async function handleChatAudio(message) {
    const { data, error } = await API.chatMessageAudio(
      message,
      appSettings.voice_id
    );

    if (error) {
      return handleGenericError();
    }

    const audio = new Audio(URL.createObjectURL(data));
    setChatAudio(audio);
    setChatAudioStop(false);
    viewer.model.speak(audio, () => setChatAudioStop(true));
  }

  async function handleUpdateSession(sessionIDNew) {
    if (loading || sessionID === sessionIDNew) return;

    setLoading(true);

    const { data, error } = await API.sessionGet(sessionIDNew);

    if (error) {
      return handleGenericError();
    }

    const { chat_history, session_name } = data;
    setSessionID(sessionIDNew);
    setSessionHistory(chat_history);
    setChatAudio(null);
    setChatAudioStop(true);
    setChatText(null);
    setLoading(false);

    toaster.create({
      description: `${t("toast_changed_to")}: ${session_name}`,
      type: "info",
    });
  }

  function handleOnAudioPlay() {
    if (chatAudio) {
      viewer.model.speak(chatAudio, () => setChatAudioStop(true));
      setChatAudioStop(false);
    }
  }

  function handleOnAudioStop() {
    viewer.model.stop();
    setChatAudioStop(true);
  }

  function handleGenericError() {
    toaster.create({
      description: t("toast_something_went_wrong"),
      type: "info",
    });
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
