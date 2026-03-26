const USERS_STORAGE_KEY = "language-learning-journal:users";
const SESSION_STORAGE_KEY = "language-learning-journal:session";

const canUseStorage = () => typeof window !== "undefined";

const readJson = (storageKey, fallbackValue) => {
  if (!canUseStorage()) {
    return fallbackValue;
  }

  const rawValue = window.localStorage.getItem(storageKey);

  if (!rawValue) {
    return fallbackValue;
  }

  try {
    return JSON.parse(rawValue);
  } catch (error) {
    return fallbackValue;
  }
};

const writeJson = (storageKey, value) => {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(storageKey, JSON.stringify(value));
};

const normalizeEmail = (email = "") => email.trim().toLowerCase();

const getUsersMap = () => readJson(USERS_STORAGE_KEY, {});

const saveUsersMap = (usersMap) => {
  writeJson(USERS_STORAGE_KEY, usersMap);
};

const saveSession = (email) => {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.setItem(SESSION_STORAGE_KEY, email);
};

const toPublicUser = (email) => ({
  uid: email,
  email,
});

export const getSessionUser = () => {
  if (!canUseStorage()) {
    return null;
  }

  const savedEmail = normalizeEmail(
    window.localStorage.getItem(SESSION_STORAGE_KEY) || "",
  );

  if (!savedEmail) {
    return null;
  }

  const usersMap = getUsersMap();

  if (!usersMap[savedEmail]) {
    window.localStorage.removeItem(SESSION_STORAGE_KEY);
    return null;
  }

  return toPublicUser(savedEmail);
};

export const logoutLocalUser = () => {
  if (!canUseStorage()) {
    return;
  }

  window.localStorage.removeItem(SESSION_STORAGE_KEY);
};

export const registerLocalUser = ({ email, password }) => {
  const normalizedEmail = normalizeEmail(email);
  const normalizedPassword = password.trim();

  if (!normalizedEmail) {
    throw new Error("INVALID_EMAIL");
  }

  if (!normalizedPassword) {
    throw new Error("MISSING_PASSWORD");
  }

  if (normalizedPassword.length < 6) {
    throw new Error("WEAK_PASSWORD");
  }

  const usersMap = getUsersMap();

  if (usersMap[normalizedEmail]) {
    throw new Error("EMAIL_EXISTS");
  }

  usersMap[normalizedEmail] = {
    password: normalizedPassword,
    words: [],
  };

  saveUsersMap(usersMap);
  saveSession(normalizedEmail);

  return toPublicUser(normalizedEmail);
};

export const loginLocalUser = ({ email, password }) => {
  const normalizedEmail = normalizeEmail(email);
  const normalizedPassword = password.trim();

  if (!normalizedEmail) {
    throw new Error("INVALID_EMAIL");
  }

  if (!normalizedPassword) {
    throw new Error("MISSING_PASSWORD");
  }

  const usersMap = getUsersMap();
  const userRecord = usersMap[normalizedEmail];

  if (!userRecord) {
    throw new Error("USER_NOT_FOUND");
  }

  if (userRecord.password !== normalizedPassword) {
    throw new Error("INVALID_CREDENTIAL");
  }

  saveSession(normalizedEmail);

  return toPublicUser(normalizedEmail);
};

export const getUserWords = (email) => {
  const normalizedEmail = normalizeEmail(email);
  const usersMap = getUsersMap();
  const userRecord = usersMap[normalizedEmail];

  if (!userRecord || !Array.isArray(userRecord.words)) {
    return [];
  }

  return userRecord.words;
};

export const saveUserWords = (email, words) => {
  const normalizedEmail = normalizeEmail(email);
  const usersMap = getUsersMap();
  const userRecord = usersMap[normalizedEmail];

  if (!userRecord) {
    throw new Error("USER_NOT_FOUND");
  }

  usersMap[normalizedEmail] = {
    ...userRecord,
    words,
  };

  saveUsersMap(usersMap);
};
