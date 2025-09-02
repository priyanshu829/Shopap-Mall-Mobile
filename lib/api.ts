/* eslint-disable @typescript-eslint/no-explicit-any */
import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse } from "axios";
import * as SecureStore from "expo-secure-store";
import { logoutUser } from "./auth";

// Set from app config or .env
const apiUrl = process.env.EXPO_PUBLIC_API_URL as string;
const apiEndPoint = `${apiUrl}`;

const createAxiosInstance = (): AxiosInstance => {
  return axios.create({
    baseURL: apiEndPoint,
    headers: {
      "Content-Type": "application/json",
    },
  });
};

const axiosInstance = createAxiosInstance();

export const parseJwt = (token: string) => {
  try {
    return JSON.parse(atob(token.split(".")?.[1] || ""));
  } catch (e) {
    console.error(e);
    return null;
  }
};

const getAccessToken = async (): Promise<string | null> => {
  try {
    return await SecureStore.getItemAsync("accessToken");
  } catch (e) {
    console.error("Error getting token", e);
    return null;
  }
};

function handleError(error: any): never {
  const responseStatus = error?.response?.status;
  if (responseStatus === 401) {
    logoutUser();
    throw new Error("Unauthorized. Please login again.");
  }
  if (responseStatus >= 400 && responseStatus < 600) {
    throw new Error(error?.response?.data?.message || "Something went wrong");
  }
  throw new Error(error?.response?.data?.message || "Something went wrong");
}

async function get(url: string, params: Record<string, any> = {}): Promise<any> {
  const token = await getAccessToken();
  const config: AxiosRequestConfig = {
    params,
    headers: {
      ...(token && { Authorization: token }),
    },
  };

  try {
    const response: AxiosResponse = await axiosInstance.get(url, config);
    return response?.data;
  } catch (error) {
    handleError(error);
  }
}

async function post(url: string, data: any = {}, isFile = false): Promise<any> {
  const token = await getAccessToken();
  const headers = {
    ...(token && { Authorization: token }),
    ...(isFile
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" }),
  };

  try {
    const response: AxiosResponse = await axiosInstance.post(
      url,
      isFile ? data : JSON.stringify(data),
      { headers }
    );
    return response?.data;
  } catch (error) {
    handleError(error);
  }
}

async function put(url: string, data: any = {}, isFile = false): Promise<any> {
  const token = await getAccessToken();
  const headers = {
    ...(token && { Authorization: token }),
    ...(isFile
      ? { "Content-Type": "multipart/form-data" }
      : { "Content-Type": "application/json" }),
  };

  try {
    const response: AxiosResponse = await axiosInstance.put(
      url,
      isFile ? data : JSON.stringify(data),
      { headers }
    );
    return response?.data;
  } catch (error) {
    handleError(error);
  }
}

async function patch(url: string, data: any = {}): Promise<any> {
  const token = await getAccessToken();
  const config: AxiosRequestConfig = {
    headers: {
      ...(token && { Authorization: token }),
    },
  };

  try {
    const response: AxiosResponse = await axiosInstance.patch(url, data, config);
    return response?.data;
  } catch (error) {
    handleError(error);
  }
}

async function deleteReq(
  url: string,
  params: Record<string, any> = {}
): Promise<any> {
  const token = await getAccessToken();
  const config: AxiosRequestConfig = {
    params,
    headers: {
      ...(token && { Authorization: token }),
    },
  };

  try {
    const response: AxiosResponse = await axiosInstance.delete(url, config);
    return response?.data;
  } catch (error) {
    handleError(error);
  }
}

const api = {
  get,
  post,
  put,
  patch,
  delete: deleteReq,
};

export default api;
