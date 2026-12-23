import { Injectable } from '@nestjs/common';
import { db } from './prisma/db.js';

@Injectable()
export class AppService {
  async getTest() {
    try {
      const test = await db.orm.public.User.all()
      return {
        message: "Working, propbably......",
        data: test
      };
    } catch (error) {
      console.error(error)
    }
  }
}
