import axios from "axios";

export const api = axios.create({ baseURL: "https://route-posts.routemisr.com" });

api.interceptors.request.use((cfg) => {
  const t = localStorage.getItem("token");
  if (t) cfg.headers.Authorization = `Bearer ${t}`;
  return cfg;
});

export const errMsg = (e) =>
  e?.response?.data?.message || e?.message || "Something went wrong";

const PASSWORD_RULE = /^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/;

export const passwordProblem = (pw) => {
  if (/[^\x20-\x7E]/.test(pw))
    return "Password has non-English characters. Switch your keyboard to English.";
  if (!PASSWORD_RULE.test(pw))
    return "Password needs 8+ characters with an uppercase letter, a lowercase letter, a number and a symbol (#?!@$%^&*-).";
  return "";
};

export const listOf =(data, ...keys) => {
  const d = data?.data ?? data;
  for (const k of keys) if (Array.isArray(d?.[k])) return d[k];
  if (Array.isArray(d)) return d;
  const first = d && Object.values(d).find(Array.isArray);
  return first || [];
};

export const userOf = (x) =>
  x?.user || x?.commentCreator || x?.creator || x?.author || {};

export const toForm = (obj) => {
  const f = new FormData();
  Object.entries(obj).forEach(([k, v]) => v != null && v !== "" && f.append(k, v));
  return f;
};
