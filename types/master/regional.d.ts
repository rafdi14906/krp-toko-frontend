export interface Country {
  code: string;
  name: string;
}

export interface Province {
  country_code: string;
  code: string;
  name: string;
}

export interface Regency {
  province_code: string;
  code: string;
  name: string;
}

export interface District {
  regency_code: string;
  code: string;
  name: string;
}

export interface Village {
  district_code: string;
  code: string;
  name: string;
}