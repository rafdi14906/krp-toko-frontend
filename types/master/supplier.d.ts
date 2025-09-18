import { Contact } from "./contact";

export interface Supplier {
  id: number;
  contact_id: number;
  using_tax: boolean;
  contact: Contact;
}