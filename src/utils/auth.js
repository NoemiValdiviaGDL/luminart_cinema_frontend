const USERS_KEY = "luminart_users";
const CURRENT_USER_KEY = "luminart_current_user"; // Unificamos el nombre a singular

// Registrar un nuevo usuario
export const register = (email, password) => {
  return new Promise((resolve, reject) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];
    const userExists = users.some((u) => u.email === email);

    if (userExists) {
      return reject(new Error("El correo ya está registrado"));
    }

    const newUser = { email, password };
    users.push(newUser);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    resolve({ success: true, user: { email } });
  });
};

// Iniciar sesión
export const authorize = (email, password) => {
  return new Promise((resolve, reject) => {
    const users = JSON.parse(localStorage.getItem(USERS_KEY)) || [];

    // Corregido: la variable se llama 'user' y JSON está bien escrito
    const user = users.find(
      (u) => u.email === email && u.password === password,
    );

    if (!user) {
      return reject(new Error("Correo o contraseña incorrectos"));
    }

    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify({ email }));
    resolve({ success: true, user: { email } });
  });
};

// Verificar si hay sesión activa
export const checkToken = () => {
  return new Promise((resolve, reject) => {
    const currentUser = JSON.parse(localStorage.getItem(CURRENT_USER_KEY));
    if (currentUser) {
      resolve({ data: currentUser });
    } else {
      reject(new Error("No hay sesión activa"));
    }
  });
};

// Cerrar sesión
export const logout = () => {
  localStorage.removeItem(CURRENT_USER_KEY);
};
