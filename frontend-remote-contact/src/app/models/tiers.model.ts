import type { Contact } from './contact.model';
import type { Address } from './address.model';
import { TiersType, TiersStatus } from './enums';

export type { TiersType, TiersStatus };

export interface Tiers {
  id: string;
  code: string;
  companyName: string;
  type: TiersType;
  statut: TiersStatus;
  contacts: Contact[];
  addresses: Address[];
}
