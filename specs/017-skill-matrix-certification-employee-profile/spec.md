# Feature Specification: Skill Matrix

**Team**: 17  
**Module Scope Only**:
- Certification Management
- Employee Skill Profile

## User Scenarios & Testing

### User Story 1 - Upload Certification (Priority: P1)

As an employee, I want to upload certification proof so that my expertise is validated.

**Acceptance Scenarios**:

1. **Given** employee is on skill profile, **When** employee enters certification details and uploads a file, **Then** certification is stored.
2. **Given** certification upload is successful, **When** record is saved, **Then** related skill is marked as `Certified`.

---

### User Story 2 - View Employee Skill Profile (Priority: P1)

As an employee, I want to view my skill profile so that I can see my current skills and certification count.

**Acceptance Scenarios**:

1. **Given** employee opens skill profile, **When** profile loads, **Then** employee information is displayed.
2. **Given** employee profile is loaded, **When** summary section is shown, **Then** total certifications is displayed.
3. **Given** employee profile is loaded, **When** skill section is shown, **Then** skills with proficiency and validation status are displayed.
4. **Given** progression data exists, **When** profile is viewed, **Then** skill progression timeline is displayed.

## Requirements

### Functional Requirements

- **FR-001**: System MUST allow employee to upload certification with fields: `Certification Name`, `Issued By`, `Issue Date`, `Certificate File`.
- **FR-002**: System MUST support certificate file formats: `PDF`, `JPG`, `PNG`.
- **FR-003**: System MUST enforce certificate file size limit of `5MB`.
- **FR-004**: System MUST store certification records for employee profile.
- **FR-005**: System MUST display employee information in employee skill profile.
- **FR-006**: System MUST display total certifications in profile summary.
- **FR-007**: System MUST display skill list with proficiency and validation status.
- **FR-008**: System MUST display skill progression timeline.
- **FR-009**: System MUST allow employee to add/update own skills in profile.
- **FR-010**: Every skill MUST belong to configured `Category` and `Subcategory`.
- **FR-011**: Skill proficiency MUST use only: `Beginner`, `Intermediate`, `Advanced`, `Expert`.
- **FR-012**: Duplicate skill entries for the same employee MUST be prevented.
- **FR-013**: Skills MUST NOT be marked `Manager Approved` without manager action.

### Key Entities

- **Employee**: Profile owner with basic employee details.
- **Employee Skill**: Employee-linked skill with category, subcategory, level, validation, and projects worked.
- **Certification**: Employee-linked certification with name, issuer, date, and document.
- **Skill Progress History**: Employee skill level changes over time.

## Non-Negotiables (Module-Relevant)

- Skills must follow `Category -> Subcategory -> Skill` structure.
- Proficiency model is fixed to 4 levels: `Beginner`, `Intermediate`, `Advanced`, `Expert`.
- Certification requires valid document upload.
- Allowed file formats are `PDF`, `JPG`, `PNG`.
- File size must not exceed `5MB`.
- Duplicate skill entries are not allowed.
- `Manager Approved` status requires manager approval action.
- Access control:
  - Employee: add/update own skills, upload certifications
  - Manager: validate skills
  - Admin: configure categories
  - Leadership: view reports

## Success Criteria

- **SC-001**: Employee can upload certification with required fields and supported file type.
- **SC-002**: Uploaded certification is stored in employee profile.
- **SC-003**: Employee can view profile with employee info, certifications count, skills, and progression timeline.
- **SC-004**: Duplicate skill entry is blocked.
