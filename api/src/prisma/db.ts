import 'dotenv/config';
import postgres, { PostgresClient } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };
import { config } from '../config/config.js';


export const contract = contractFromJson<Contract>(contractJson);



export const db: PostgresClient<Contract> = postgres({
  contract,
  url: config.DATABASE_URL,
});
