import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL,
  withCredentials: true,
});

console.log(process.env.NEXT_PUBLIC_API_URL);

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
    } = await api.get("/chat/sessions", {
      withCredentials: true,
    });
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatStart(message) {
  try {
    const {
      data: { data },
      error,
    } = await api.post(
      "/chat/start",
      {
        message,
        language: "en-US",
      },
      {
        withCredentials: true,
      }
    );
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatMessage(message, session_id) {
  try {
    const {
      data: { data },
      error,
    } = await api.post(
      `/chat/sessions/${session_id}/messages`,
      {
        message,
        language: "en-US",
      },
      {
        withCredentials: true,
      }
    );
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function chatMessageAudio(message) {
  try {
    const { data, error } = await api.post(
      "/audio",
      {
        text: message,
        language: "en",
      },
      {
        withCredentials: true,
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
    } = await api.get(`/chat/sessions/${session_id}`, {
      withCredentials: true,
    });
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
};
