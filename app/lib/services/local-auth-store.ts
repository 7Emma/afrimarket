import { randomUUID } from "crypto";
import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type LocalAuthUser = {
  id: string;
  email: string;
  name: string;
  password: string;
  role: "USER";
  status: "ACTIVE" | "INACTIVE" | "SUSPENDED";
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
};

const STORE_DIR = path.join(process.cwd(), ".data");
const STORE_FILE = path.join(STORE_DIR, "auth-users.json");

const ensureStore = async () => {
  await mkdir(STORE_DIR, { recursive: true });
  try {
    await readFile(STORE_FILE, "utf8");
  } catch {
    await writeFile(STORE_FILE, "[]", "utf8");
  }
};

const readUsers = async (): Promise<LocalAuthUser[]> => {
  await ensureStore();
  const content = await readFile(STORE_FILE, "utf8");
  try {
    const users = JSON.parse(content);
    return Array.isArray(users) ? (users as LocalAuthUser[]) : [];
  } catch {
    return [];
  }
};

const writeUsers = async (users: LocalAuthUser[]) => {
  await ensureStore();
  await writeFile(STORE_FILE, JSON.stringify(users, null, 2), "utf8");
};

export const findLocalUserByEmail = async (email: string) => {
  const users = await readUsers();
  return users.find((u) => u.email.toLowerCase() === email.toLowerCase());
};

export const createLocalUser = async (data: {
  name: string;
  email: string;
  password: string;
  status?: "ACTIVE" | "INACTIVE" | "SUSPENDED";
}) => {
  const users = await readUsers();
  const now = new Date().toISOString();
  const user: LocalAuthUser = {
    id: randomUUID(),
    name: data.name,
    email: data.email,
    password: data.password,
    role: "USER",
    status: data.status ?? "ACTIVE",
    createdAt: now,
    updatedAt: now,
  };
  users.push(user);
  await writeUsers(users);
  return user;
};

export const updateLocalUserById = async (
  id: string,
  patch: Partial<LocalAuthUser>
) => {
  const users = await readUsers();
  const index = users.findIndex((u) => u.id === id);
  if (index < 0) return null;

  users[index] = {
    ...users[index],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  await writeUsers(users);
  return users[index];
};
