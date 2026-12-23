import 'dotenv/config';
import postgres, { PostgresClient } from '@prisma/orm-postgres/runtime';
import { contractFromJson } from '@prisma/orm-postgres/static';
import type { Contract } from './contract.d.js';
import contractJson from './contract.json' with { type: 'json' };

export const contract = contractFromJson<Contract>(contractJson);

const dburl = process.env.DATABASE_URL || ""

if (!dburl) {
  console.error('DATABASE_URL environment variable is not set');
}

export const db: PostgresClient<Contract> = postgres({
  contract,
  url: dburl,
});
