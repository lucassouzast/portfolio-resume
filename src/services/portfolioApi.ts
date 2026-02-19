import type { AxiosError } from "axios";
import { api } from "./api";

export type ProjectType = "completed" | "learning";

export type ProjectImage = {
  imageUrl: string;
  imagePublicId?: string;
};

export type Project = {
  _id: string;
  title: string;
  description: string;
  image?: string;
  imagePublicId?: string;
  images?: ProjectImage[];
  githubLink?: string;
  liveUrl?: string;
  technologies?: string[];
  type?: ProjectType;
  createdAt?: string;
  updatedAt?: string;
};

export type LoginBody = { username: string; password: string };
export type LoginResponse = { token: string };

export type CreateProjectPayload = {
  title: string;
  description: string;
  image: string;
  imagePublicId?: string;
  images?: ProjectImage[];
  githubLink?: string;
  liveUrl?: string;
  technologies: string[];
  type: ProjectType;
};

export type UpdateProjectPayload = Partial<CreateProjectPayload>;

export type UploadProjectImageResponse = {
  imageUrl: string;
  imagePublicId: string;
};

export type UploadProjectImagesResponse = {
  images: ProjectImage[];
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

export const GetProjectByIdService = async (token: string, projectId: string) => {
  try {
    const response = await api.get<Project>(`/projects/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const UpdateProjectService = async (
  token: string,
  projectId: string,
  body: UpdateProjectPayload,
) => {
  try {
    const response = await api.put<Project>(`/projects/${projectId}`, body, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const DeleteProjectService = async (token: string, projectId: string) => {
  try {
    const response = await api.delete<{ message?: string }>(`/projects/${projectId}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const UploadProjectImageService = async (token: string, file: File) => {
  try {
    const formData = new FormData();
    formData.append("image", file);

    const response = await api.post<UploadProjectImageResponse>(
      "/projects/upload-image",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const UploadProjectImagesService = async (token: string, files: File[]) => {
  try {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("images", file);
    });

    const response = await api.post<UploadProjectImagesResponse>(
      "/projects/upload-images",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};

export const UploadProjectImagesToProjectService = async (
  token: string,
  projectId: string,
  files: File[],
) => {
  try {
    const formData = new FormData();
    files.forEach((file) => {
      formData.append("images", file);
    });

    const response = await api.post<Project>(
      `/projects/${projectId}/upload-images`,
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    return response;
  } catch (error) {
    console.log(error);
    throw new Error(getAxiosErrorMessage(error));
  }
};
