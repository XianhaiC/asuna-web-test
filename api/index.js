import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

// TODO: integrate this part of the actual flow
async function authSignup(email) {
  try {
    const { data, error } = await api.post("/auth/signup", {
      email,
      password: "testpassword123",
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function authLogin(email) {
  try {
    const { data, error } = await api.post("/auth/login", {
      email,
      password: "testpassword123",
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function authMe() {
  try {
    const { data, error } = await api.get("/auth/me");
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

// this is used by the middleware
async function authMeProxied(origin, accessToken) {
  try {
    const { data, error } = await axios.get(`${origin}/api/auth/me`, {
      withCredentials: true,
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatSessions() {
  try {
    const {
      data: { data },
      error,
    } = await api.get("/chat/sessions");
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatStart(message, extraData) {
  try {
    const {
      data: { data },
      error,
    } = await api.post("/chat/start", {
      message,
      language: "en-US",
      ...extraData,
      model_id: "us.meta.llama4-maverick-17b-instruct-v1:0",
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatMessage(message, session_id, extraData) {
  console.log(extraData);
  try {
    const {
      data: { data },
      error,
    } = await api.post(`/chat/sessions/${session_id}/messages`, {
      message,
      language: "en-US",
      ...extraData,
      model_id: "us.meta.llama4-maverick-17b-instruct-v1:0",
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatMessageAudio(message, voice_id) {
  try {
    const { data, error } = await api.post(
      "/audio",
      {
        text: message,
        voice_id,
      },
      {
        responseType: "blob",
      }
    );
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function sessionGet(session_id) {
  try {
    const {
      data: { data },
      error,
    } = await api.get(`/chat/sessions/${session_id}`);
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function backgroundUpload(file) {
  try {
    const formData = new FormData();
    formData.append("background", file);

    const {
      data: { data },
      error,
    } = await api.post("/user/settings/background", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function userSettingsUpdate(settings = {}) {
  try {
    const {
      data: { data },
      error,
    } = await api.patch("/user", settings);
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function userSettingsGet() {
  try {
    const {
      data: { data },
      error,
    } = await api.get("/user");
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

export default {
  authSignup,
  authLogin,
  authMe,
  authMeProxied,
  chatSessions,
  chatStart,
  chatMessage,
  chatMessageAudio,
  sessionGet,
  userSettingsGet,
  userSettingsUpdate,
  backgroundUpload,
};
