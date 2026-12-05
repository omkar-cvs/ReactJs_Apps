export const API_USER_URL = "http://localhost:3000/users";

export const getUsers = async () => {
  const response = await fetch(API_USER_URL);
  if (!response.ok) {
    throw new Error("Failed to getUsers");
  }

  return await response.json();
};

export const registerUser = async (user) => {
  const response = await fetch(API_USER_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });

  if (!response.ok) {
    throw new Error("Failed to  user registration");
  }

  return await response.json();
};

export const loginUser = async (user) => {
  console.log("loginUser() user: ", user);

  const users = await getUsers();

  const isValidUser = await users.some(
    (u) => u.email === user.email && u.password === user.password,
  );

  return isValidUser;
};
