export const API_USER_URL = "http://localhost:3000/users";

export const saveUser = async (user) => {
  console.log(user);

  const response = await fetch(API_USER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to Save User in JSON DB");
  }

  const result = await response.json();
  return result;
};

export const getUsers = async () => {
  const response = await fetch(API_USER_URL);

  if (!response.ok) {
    throw new Error("Failed to load in JSON DB");
  }

  const result = await response.json();

  return result;
};

export const login = async (user) => {
  const normalizedEmail = user?.email?.trim().toLowerCase();
  const users = await getUsers();

  const isUserValid = users.some(
    (u) =>
      u?.email?.trim().toLowerCase() === normalizedEmail &&
      u.password === user.password,
  );

  return isUserValid;
};
