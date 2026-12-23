import { Injectable } from '@nestjs/common';
import { db } from './prisma/db.js';

@Injectable()
export class AppService {
  async getHello() {
    try {
      const test = await db.orm.public.User.all()
      return test;
    } catch (error) {
      console.error(error)
    }
  }
}
