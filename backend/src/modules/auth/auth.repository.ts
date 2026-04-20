import { prisma } from '../../lib/prisma';

export const authRepository = {
  findUserByEmail(email: string) {
    return prisma.user.findUnique({ where: { email } });
  },

  createUser(email: string, passwordHash: string) {
    return prisma.user.create({
      data: { email, passwordHash },
    });
  },
};
