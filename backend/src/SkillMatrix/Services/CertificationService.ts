/**
 * Certifications: upload (PDF/JPG/PNG, max 5MB), list my certifications, approve/reject (manager).
 * See specs/001-skill-matrix-module/data-model.md and contracts/api-skill-matrix.md
 */

import type { Certification, ApprovalStatus } from '../Models/types';

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIMES = ['application/pdf', 'image/jpeg', 'image/png'];

export class CertificationService {
  /** Upload: validate file type and size; store file_ref via ITP document storage; persist Certification with approval_status Pending. */
  async upload(
    employeeId: string,
    params: { skill_id?: string; name: string; issuer?: string; issued_date?: string },
    fileRef: string
  ): Promise<Certification> {
    // TODO: validate file size <= MAX_FILE_BYTES and mime in ALLOWED_MIMES before storing
    throw new Error('Not implemented: wire to ITP document storage and repository');
  }

  /** List my certifications. */
  async listMyCertifications(employeeId: string): Promise<Certification[]> {
    // TODO: await repo.findByEmployeeId(employeeId)
    return [];
  }

  /** Manager approve/reject. */
  async setApproval(certificationId: string, approvalStatus: ApprovalStatus, approvedById: string): Promise<Certification | null> {
    // TODO: ensure approvedById is manager of certification.employee_id (ITP); then update
    throw new Error('Not implemented: wire to repository and ITP');
  }
}
