"use client";

import React, { createContext, useContext, useState } from "react";

const AsunaLanguageContext = createContext();

const Language = {
  EN_US: "en-US",
  ZH_CN: "zh-CN",
  JA_JP: "ja-JP",
  KO_KR: "ko-KR",
};

const translations = {
  [Language.EN_US]: {
    // navigation
    new_chat: "New chat",
    chat_history: "Chat history",
    // settings
    settings: "Settings",
    email: "Email",
    display_name: "Display name",
    notifications: "Notifications",
    notifications_updates: "Email me updates about the Asuna platform.",
    notifications_promotions: "Email me promotions about the Asuna platform.",
    log_out: "Log out",
    // customize
    customize: "Customize",
    avatar: "Avatar",
    background: "Background",
    model: "Model",
    preview: "Preview",
    default: "Default",
    light_palette: "Light palette",
    dark_palette: "Dark palette",
    custom_background: "Custom background",
    upload_file: "Upload file",
    selected_model: "Selected model",
    search_for_models: "Search for models...",
    // chat
    message: "Message...",
    you: "You",
    // avatar -- TODO: fix this
    avatar_asuna: "Asuna",
    avatar_satoshi: "Satoshi",
    // generic
    save_changes: "Save changes",
    // toasts
    toast_information_update: "Your information has been updated.",
    toast_avatar_update: "Your avatar has been updated.",
    toast_model_update: "Your model has been updated.",
    toast_started_new_chat: "Started new chat.",
    toast_something_went_wrong: "Something went wrong.",
    toast_changed_to: "Changed to",
  },
  [Language.ZH_CN]: {},
  [Language.JA_JP]: {},
  [Language.KO_KR]: {},
};

export function AsunaLanguageProvider({ children }) {
  const [language, setLanguage] = useState(Language.EN_US);

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <AsunaLanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </AsunaLanguageContext.Provider>
  );
}

export function useAsunaLanguage() {
  const context = useContext(AsunaLanguageContext);
  if (!context) {
    throw new Error(
      "useAsunaLanguage must be used within a AsunaLanguageProvider"
    );
  }
  return context;
}
