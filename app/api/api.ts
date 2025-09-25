import axios, { AxiosError } from "axios";

export type ApiError = AxiosError<{ error: string }>;

const apiKeyLayer = process.env.NEXT_PUBLIC_API_LAYER_API_KEY;
const apiKeyOpenCage = process.env.NEXT_PUBLIC_OPENCAGE_API_KEY;

export const exchangeApi = axios.create({
  baseURL: "https://api.apilayer.com/exchangerates_data/",
  headers: { apikey: apiKeyLayer ?? "" },
});

export const opencageApi = axios.create({
  baseURL: "https://api.opencagedata.com/geocode/v1/json",
  params: {
    key: apiKeyOpenCage,
    language: "en",
  },
});
