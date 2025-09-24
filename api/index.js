import axios from "axios";
import delay from "delay";

// TODO: integrate this part of the actual flow
async function authSignup(email) {
  try {
    const { data, error } = await axios.post(
      "http://localhost:3000/api/v0/auth/signup",
      { email, password: "testpassword123" }
    );
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function authLogin(email) {
  try {
    const { data, error } = await axios.post(
      "http://localhost:3000/api/v0/auth/login",
      { email, password: "testpassword123" },
      { withCredentials: true }
    );
    return { data, error };
  } catch (error) {
    return { data: null, error: "Something went wrong." };
  }
}

async function authMe() {
  try {
    const { data, error } = await axios.get(
      "http://localhost:3000/api/v0/auth/me",
      { withCredentials: true }
    );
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
    } = await axios.get("http://localhost:3000/api/v0/chat/sessions", {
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
    } = await axios.post(
      "http://localhost:3000/api/v0/chat/start",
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
    } = await axios.post(
      `http://localhost:3000/api/v0/chat/sessions/${session_id}/messages`,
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
    const { data, error } = await axios.post(
      `http://localhost:3000/api/v0/audio`,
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
    } = await axios.get(
      `http://localhost:3000/api/v0/chat/sessions/${session_id}`,
      {
        withCredentials: true,
      }
    );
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
