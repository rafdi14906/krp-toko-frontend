import { API_ENDPOINTS } from "@/lib/constants/endpoint";
import { handleApiResponse } from "../apiHelper";

export const regionalService = {
  getCountries: async (token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.COUNTRY.INDEX}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  getProvinces: async (countryCode: string, token: string) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.PROVINCE.INDEX_BY_COUNTRY(countryCode)}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  getRegencies: async (
    countryCode: string,
    provinceCode: string,
    token: string
  ) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.REGENCY.INDEX_BY_PROVINCE(
      countryCode,
      provinceCode
    )}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  getDistricts: async (
    countryCode: string,
    provinceCode: string,
    regencyCode: string,
    token: string
  ) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.DISTRICT.INDEX_BY_REGENCY(
      countryCode,
      provinceCode,
      regencyCode
    )}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
  getVillages: async (
    countryCode: string,
    provinceCode: string,
    regencyCode: string,
    villageCode: string,
    token: string
  ) => {
    const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL + API_ENDPOINTS.MASTER.VILLAGE.INDEX_BY_DISTRICT(
      countryCode,
      provinceCode,
      regencyCode,
      villageCode
    )}`, {
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    })
    return handleApiResponse(response)
  },
}