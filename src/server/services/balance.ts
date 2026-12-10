import { Prisma } from '@prisma/client';
import { prisma } from '../db';
import { num } from '../serialize';

type Db = Prisma.TransactionClient | typeof prisma;

/**
 * Ledger balance: everything ever charged minus every approved (SUCCESS) payment.
 * A partial payment therefore reduces the due by exactly the amount paid, whatever
 * the status of the individual records. Never negative (advance shows as 0).
 */
export async function userBalance(userId: number, db: Db = prisma): Promise<number> {
  const map = await balancesFor([userId], db);
  return map.get(userId) ?? 0;
}

/** Outstanding balance per user id, in two queries. */
export async function balancesFor(userIds: number[], db: Db = prisma): Promise<Map<number, number>> {
  const map = new Map<number, number>();
  if (!userIds.length) return map;
  const [charged, paid] = await Promise.all([
    db.tiffinRecord.groupBy({
      by: ['userId'],
      where: { userId: { in: userIds } },
      _sum: { chargedAmount: true },
    }),
    db.payment.groupBy({
      by: ['userId'],
      where: { userId: { in: userIds }, status: 'SUCCESS' },
      _sum: { amount: true },
    }),
  ]);
  const paidBy = new Map(paid.map((p) => [p.userId, num(p._sum.amount)]));
  for (const c of charged) {
    const due = num(c._sum.chargedAmount) - (paidBy.get(c.userId) ?? 0);
    if (due > 0.0001) map.set(c.userId, Math.round(due * 100) / 100);
  }
  return map;
}

/** Ids of customers (ROLE_EMPLOYEE, optionally only ACTIVE) with a balance above zero, with their dues. */
export async function customersWithDues(opts: { activeOnly?: boolean } = {}, db: Db = prisma) {
  const users = await db.user.findMany({
    where: { role: 'ROLE_EMPLOYEE', ...(opts.activeOnly && { status: 'ACTIVE' }) },
    orderBy: { id: 'asc' },
  });
  const dues = await balancesFor(users.map((u) => u.id), db);
  return users.filter((u) => dues.has(u.id)).map((u) => ({ user: u, due: dues.get(u.id)! }));
}
