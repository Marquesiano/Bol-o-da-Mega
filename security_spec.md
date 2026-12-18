# Security Specification — Bolão PIX

## 1. Data Invariants
1. `bolao/main` can only be created, modified, or deleted (delete forbidden) by a verified Admin (`limaomarques1999@gmail.com` with `email_verified == true` or listed in `/admins/{uid}`).
2. `quotas/{quotaId}` can only be created or deleted by a verified Admin.
3. Public participants can read `bolao/main` and list/get `quotas/{quotaId}` (which hold only non-PII quota numbers, status, and display name), but CANNOT read `quota_claims/{claimId}` (which stores participant WhatsApp/contact PII).
4. A public participant can update `quotas/{quotaId}` ONLY when transitioning `status` from `'disponivel'` to `'pago'`, providing a valid `participantName` (2..60 chars), preserving `number`, setting `updatedAt == request.time`, and touching only `['status', 'participantName', 'updatedAt']`.
5. Once a quota reaches `status == 'pago'`, it is locked against public edits or overwrites (only an Admin can revert or edit it).
6. A `quota_claims/{claimId}` document can only be created if the referenced `quotas/{quotaId}` exists and is transitioning/set to `'pago'` in the same atomic batch (`getAfter(...)` check).

## 2. Dirty Dozen Payloads (Must All Return PERMISSION_DENIED)
1. Unauthenticated write to `bolao/main` attempting to replace `pixKey` with attacker's key.
2. Signed-in non-admin user attempting to update `bolao/main` `quotaPrice` or `pixKey`.
3. Spoofed admin token with `email == 'limaomarques1999@gmail.com'` and `email_verified == false`.
4. Public user attempting to update `quotas/01` when `existing().status == 'pago'` (stealing an already-paid quota).
5. Public user attempting to revert `quotas/01` from `'pago'` back to `'disponivel'`.
6. Public user attempting to alter `quotas/01` `number` field during a claim update.
7. Shadow field injection on `quotas/01` update (`extraField: true`).
8. Oversized `participantName` (> 60 chars) on `quotas/01` update (resource poisoning).
9. Forged client `updatedAt` timestamp not equal to `request.time`.
10. Unauthenticated user attempting `get` or `list` on `quota_claims` (PII leak).
11. Public user attempting to create a `quota_claims` entry referencing a non-existent `quotaId` (`999`).
12. Oversized document ID (`> 128` chars or invalid characters) on any single-document path.
