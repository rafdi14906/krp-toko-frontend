import { ContactDetail, ContactDetailFull } from "./contact-detail";
import { ContactType, ContactTypeContactTable } from "./contact-type";

export type Salutation = 'Tuan' | 'Nyonya' | 'Nona';
export type IdentityType = '' | 'KTP' | 'Passport' | 'SIM' | 'Lainnya';
export type Type = 'customer' | 'employee' | 'other' | 'vendor';

export interface Contact {
  id: number;
  name: string;
  company: string;
  detail: ContactDetail
}

export interface ContactTable {
  id: number;
  name: string;
  email: string;
  phone: string;
  type: string;
  company: string;
  is_active: boolean;
  detail: ContactDetail;
  types: ContactTypeContactTable[];
}

export interface ContactFull {
  id: number;
  saluation: Salutation;
  name: string;
  company?: string;
  phone?: string;
  secondary_phone?: string;
  fax?: string;
  email?: string;
  is_active: boolean;
  types: ContactType[];
  detail?: ContactDetailFull;
}