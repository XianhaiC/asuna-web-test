import delay from "delay";

async function authLogin() {
  await delay(1000);
  return { data: null, err: null };
}

export default { authLogin };
