import 'dotenv/config';
import z from "zod"

const configSchema = z.object({
    DATABASE_URL: z.string(),
    PORT: z.coerce.number().default(3001)
})


export const config = configSchema.parse(process.env)