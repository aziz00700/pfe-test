export enum AddressType {
  HQ = 'HQ',
  BILLING = 'BILLING',
  DELIVERY = 'DELIVERY',
  OTHER = 'OTHER',
}

export interface Address {
  street: string;
  city: string;
  zipCode: string;
  country: string;
  addressType: AddressType;
}
