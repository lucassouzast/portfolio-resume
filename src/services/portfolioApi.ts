import type { AxiosError } from "axios";
import { api } from "./api";

export type ProjectType = "completed" | "learning";

export type Project = {
  _id: string;
  title: string;
  description: string;
  image?: string;
  githubLink?: string;
  liveUrl: string;
  technologies?: string[];
  type?: ProjectType;
};

export type LoginBody = { username: string; password: string };
export type LoginResponse = { token: string };

export type CreateProjectPayload = {
  title: string;
  description: string;
  image: string;
  githubLink?: string;
  liveUrl: string;
  technologies: string[];
  type: ProjectType;
};

const getAxiosErrorMessage = (error: unknown) => {
  const axiosError = error as AxiosError<any>;

  const messageFromApi = axiosError?.response?.data?.message;
  if (typeof messageFromApi === "string" && messageFromApi.trim()) {
    return messageFromApi;
  }

  if (typeof axiosError?.message === "string" && axiosError.message.trim()) {
    return axiosError.message;
  }

  return "Request failed";
};

export const LoginService = async (body: LoginBody) => {
  try {
    const response = await api.post<LoginResponse>("/auth/login", body);
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const ListProjectsService = async (token?: string) => {
  try {
    const response = await api.get<Project[]>("/projects", {
      headers: token ? { Authorization: `Bearer ${token}` } : undefined,
    });
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const CreateProjectService = async (
  token: string,
  body: CreateProjectPayload,
) => {
  try {
    const response = await api.post<Project>("/projects", body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};
