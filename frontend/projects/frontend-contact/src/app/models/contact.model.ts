import { Tiers } from '../../../../frontend-tiers/src/app/models/tiers.model';

export interface Contact {
    id?: number;
    firstName?: string;
    lastName?: string;
    email?: string;
    mobilePhone?: string;
    workPhone?: string;
    jobTitle?: string;
    statut?: string;
    tiers?: Tiers;
}
