import { IdentityType } from "./contact";

export interface ContactDetail {
  address: string;
}

export interface ContactDetailFull {
  country_code?: string;
  province_code?: string;
  regency_code?: string;
  district_code?: string;
  village_code?: string;
  address?: string;
  identity_type: IdentityType;
  identity_number?: string;
  npwp?: string;
}