/**
 * Auth Service
 * Mock authentication — replace with real API calls when backend is ready.
 */

const delay = (ms = 500) => new Promise((r) => setTimeout(r, ms));

// Mock user database
const mockUsers = [
  {
    id: '1',
    email: 'demo@omrum.com',
    firstName: 'Ali',
    lastName: 'Yılmaz',
    password: 'Demo1234',
  },
];

export const authService = {
  async login(email, password) {
    await delay(800);
    const user = mockUsers.find(
      (u) => u.email === email && u.password === password
    );
    if (!user) {
      throw new Error('Invalid email or password');
    }
    const { password: _, ...safeUser } = user;
    return {
      user: safeUser,
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  async register(userData) {
    await delay(800);
    const exists = mockUsers.find((u) => u.email === userData.email);
    if (exists) {
      throw new Error('An account with this email already exists');
    }
    const newUser = {
      id: String(mockUsers.length + 1),
      ...userData,
    };
    mockUsers.push(newUser);
    const { password: _, confirmPassword: __, ...safeUser } = newUser;
    return {
      user: safeUser,
      token: 'mock-jwt-token-' + Date.now(),
    };
  },

  async logout() {
    await delay(200);
    return { success: true };
  },
};
