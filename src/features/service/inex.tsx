import axios from "axios";
import { ApiResponse, CreateFreeConsultationPayload } from "../Home/types/Consultation";

export const marketingApiClient = axios.create({
  baseURL: "https://marketing.geektest.ir/api",
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

marketingApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error);
  },
);


const ENDPOINTS = {
  CreateFreeConsultation: "/Consulation/CreateFreeConsultation",
} as const;

export async function createFreeConsultation(
  payload: CreateFreeConsultationPayload,
): Promise<ApiResponse> {
  const response = await marketingApiClient.post<ApiResponse>(
    ENDPOINTS.CreateFreeConsultation,
    payload,
  );

  return response.data;
}