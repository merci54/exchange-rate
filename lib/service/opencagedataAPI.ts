import axios from "axios";
import { nextServer } from "./api";

interface Coordinates {
  latitude: number;
  longitude: number;
}

interface OpenCageCurrency {
  iso_code: string;
  name: string;
  symbol: string;
}

interface OpenCageResoult {
  annotations: {
    currency: OpenCageCurrency;
  };
}

interface OpenCageResponse {
  results: OpenCageResoult[];
}

export const getUserInfo = async ({
  latitude,
  longitude,
}: Coordinates): Promise<OpenCageResponse> => {
  const { data } = await nextServer.get<OpenCageResponse>("/location", {
    params: {
      params: {
        lat: latitude,
        lng: longitude,
      },
    },
  });

  return data;
};
