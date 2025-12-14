import { Client, Functions, Databases, Account } from "appwrite";

const client = new Client()
  .setEndpoint(import.meta.env.VITE_APPWRITE_ENDPOINT)
  .setProject(import.meta.env.VITE_APPWRITE_PROJECT_ID);

export const account = new Account(client);
export const database = new Databases(client);
export const functions = new Functions(client);

export { ID, Query, Permission, Role, OAuthProvider } from "appwrite";
