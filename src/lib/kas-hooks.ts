import { type SessionUser } from "@/lib/rbac";
import { isLatberEventTitle } from "@/lib/latber";

// Seluruh integrasi posting & pembalikan otomatis ke Buku Kas dinonaktifkan agar
// pembukuan Kas (/admin/kas) dikelola 100% secara manual oleh pengurus.

export async function postKasFromIuranPaid(_opts: {
  user: SessionUser;
  billingId: string;
  amount: number;
  description?: string | null;
  dueDate?: Date | null;
  memberDojoId: string | null;
  memberId?: string | null;
  memberName?: string | null;
  action: "approve" | "mark_paid" | "reject";
}) {
  return;
}

export async function postKasFromUktPaid(_opts: {
  user: SessionUser;
  billingId: string;
  amount: number;
  memberName: string;
  memberNia?: string | null;
  periodTitle: string;
  memberDojoId?: string | null;
  komisiRanting?: number;
}) {
  return;
}

export async function postKasFromLatberPaid(_opts: {
  user: SessionUser;
  billingId: string;
  feeAmount: number;
  komisiRanting: number;
  memberName: string;
  memberNia?: string | null;
  periodTitle: string;
  memberDojoId: string | null;
}) {
  return;
}

export async function postKasFromEventPaid(_opts: {
  user: SessionUser;
  billingId: string;
  amount: number;
  memberName: string;
  memberNia?: string | null;
  eventTitle: string;
  memberDojoId?: string | null;
}) {
  return;
}

export async function voidKasFromBilling(_billingId: string, _userId?: string) {
  return;
}

export async function postKasFromWasitJuriPaid(_opts: {
  user: SessionUser;
  registrationId: string;
  feeAmount: number;
  submissionType: string;
  paymentMethod?: string | null;
  memberName: string;
  memberNia?: string | null;
  periodTitle: string;
  dojoId: string;
}): Promise<{ synced: boolean; warning?: string }> {
  return { synced: false };
}

export async function voidKasFromWasitJuri(
  _registrationId: string,
  _userId?: string | null,
): Promise<{ voided: boolean; warning?: string }> {
  return { voided: false };
}

export function classifyBillingForKas(billing: {
  type?: string | null;
  description?: string | null;
  registrationId?: string | null;
}): "iuran" | "ukt" | "latber" | "event" | "skip" {
  const blob = `${billing.type ?? ""} ${billing.description ?? ""}`;
  if (isLatberEventTitle(blob) || /latihan bersama/i.test(blob)) return "latber";
  if (/\bUKT\b/i.test(blob)) return "ukt";
  if (billing.registrationId || /\bevent\b/i.test(blob) || /\bgashuku\b/i.test(blob) || /\bkejuaraan\b/i.test(blob) || /\bpertandingan\b/i.test(blob)) return "event";
  return "iuran";
}
