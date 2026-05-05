export const API_URL = "https://script.google.com/macros/s/AKfycbzBBZhYlkWWY3jgEpOpPU44pwSdSUS0vEKKz08NEPzpk0r9fCRMvDkL5TU13oyi4zpj/exec";

const USERS_KEY = "resume_builder_users";
const SESSION_KEY = "resume_builder_session";

const getStoredUsers = () => {
  if (typeof window === "undefined") {
    return [];
  }

  try {
    return JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
  } catch {
    return [];
  }
};

const setStoredUsers = (users) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

const setSession = (email) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      SESSION_KEY,
      JSON.stringify({
        email,
        loggedInAt: new Date().toISOString(),
      })
    );
  }
};

export const logoutUser = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem(SESSION_KEY);
  }
};

export const isUserLoggedIn = () => {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    const session = JSON.parse(localStorage.getItem(SESSION_KEY) || "null");
    return Boolean(session?.email);
  } catch {
    return false;
  }
};

const parseApiResponse = async (res) => {
  const text = await res.text();

  try {
    return JSON.parse(text);
  } catch {
    return {
      status: res.ok ? "success" : "error",
      message: res.ok
        ? "Request completed successfully."
        : "Auth service is unavailable right now.",
      raw: text,
    };
  }
};

export const loginUser = async (data) => {
  const email = data.email?.trim();
  const password = data.password?.trim();

  if (!email || !password) {
    return {
      status: "error",
      message: "Please enter both email and password.",
    };
  }

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ type: "login", email, password }),
    });

    const result = await parseApiResponse(res);

    if (res.ok && result.status === "success") {
      setSession(email);
      return result;
    }
  } catch (error) {
    console.warn("Remote login failed, using local fallback.", error);
  }

  const users = getStoredUsers();
  const matchedUser = users.find(
    (user) =>
      user.email?.toLowerCase() === email.toLowerCase() &&
      user.password === password
  );

  if (matchedUser) {
    setSession(email);
    return {
      status: "success",
      message: "Logged in successfully.",
    };
  }

  return {
    status: "error",
    message: users.length === 0
      ? "Please create an account first."
      : "Invalid credentials. Please try again.",
  };
};

export const signupUser = async (data) => {
  const email = data.email?.trim();
  const password = data.password?.trim();

  if (!email || !password) {
    return {
      status: "error",
      message: "Please enter both email and password.",
    };
  }

  const users = getStoredUsers();
  const existingUser = users.find(
    (user) => user.email?.toLowerCase() === email.toLowerCase()
  );

  if (existingUser) {
    return {
      status: "error",
      message: "User already exists. Please log in.",
    };
  }

  setStoredUsers([...users, { email, password }]);

  try {
    const res = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ type: "signup", email, password }),
    });

    const result = await parseApiResponse(res);

    if (res.ok && result.status === "success") {
      return result;
    }
  } catch (error) {
    console.warn("Remote signup failed, user was saved locally.", error);
  }

  return {
    status: "success",
    message: "Account created successfully.",
  };
};