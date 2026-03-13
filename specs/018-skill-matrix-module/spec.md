# Feature Specification: Skill Matrix Module

**Feature Branch**: `018-skill-matrix-module`  
**Created**: 2026-03-13  
**Status**: Draft  
**Input**: User description: "Build a Skill Matrix Module for the In Time Pro workforce platform that enables employees to manage their skill profiles, allows managers to validate skills, and provides leadership with analytics on organizational capabilities to support project allocation, workforce planning, and employee development."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Employee Manages Skill Profile (Priority: P1)

Employees can add, update, and track their skills with evidence submission for validation.

**Why this priority**: Core functionality for skill management.

**Independent Test**: Can be fully tested by employee adding a skill, uploading certification, and viewing profile.

**Acceptance Scenarios**:

1. **Given** an employee is logged in, **When** they add a new skill, **Then** the skill is saved to their profile.
2. **Given** an employee has a skill, **When** they upload a certification, **Then** the evidence is attached.
3. **Given** an employee submits a skill for validation, **When** the manager reviews it, **Then** the status updates.
4. **Given** employee is on skill profile, **When** employee enters certification details and uploads a file, **Then** certification is stored.
5. **Given** certification upload is successful, **When** record is saved, **Then** related skill is marked as `Certified`.
6. **Given** employee opens skill profile, **When** profile loads, **Then** employee information is displayed.
7. **Given** employee profile is loaded, **When** summary section is shown, **Then** total certifications is displayed.
8. **Given** employee profile is loaded, **When** skill section is shown, **Then** skills with proficiency and validation status are displayed.
9. **Given** progression data exists, **When** profile is viewed, **Then** skill progression timeline is displayed.

---

### User Story 2 - Manager Validates Skills (Priority: P2)

Managers review and approve employee skills to ensure accuracy.

**Why this priority**: Ensures credibility of skill data.

**Independent Test**: Can be tested by manager reviewing pending skills and approving or rejecting.

**Acceptance Scenarios**:

1. **Given** a skill is submitted for validation, **When** the manager approves it, **Then** the skill level is confirmed.
2. **Given** a skill lacks evidence, **When** the manager requests changes, **Then** the employee is notified.

---

### User Story 3 - Leadership Views Analytics (Priority: P3)

Leadership accesses dashboards for workforce insights.

**Why this priority**: Supports decision-making for allocation and planning.

**Independent Test**: Can be tested by generating reports and viewing heatmaps.

**Acceptance Scenarios**:

1. **Given** skill data exists, **When** leadership views the dashboard, **Then** skill gaps are identified.
2. **Given** project requirements, **When** matching skills, **Then** suitable employees are suggested.

### Edge Cases

- What happens when duplicate skills are added?
- How does the system handle expired certifications?
- What if a manager is unavailable for validation?

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: System MUST enforce skill taxonomy structure (category → subcategory → skill).
- **FR-002**: System MUST standardize proficiency levels (Beginner, Intermediate, Advanced, Expert).
- **FR-003**: System MUST require evidence for skill validation (certifications or project experience).
- **FR-004**: System MUST allow role-based access (employees add, managers validate, admins manage taxonomy).
- **FR-005**: System MUST prevent duplicate skill entries.
- **FR-006**: System MUST maintain audit logs for skill changes.
- **FR-007**: System MUST integrate with employee profiles, project allocation, and performance reviews.
- **FR-008**: System MUST provide analytics dashboards (gap analysis, heatmaps, reports).
- **FR-009**: System MUST allow employee to upload certification with fields: `Certification Name`, `Issued By`, `Issue Date`, `Certificate File`.
- **FR-010**: System MUST support certificate file formats: `PDF`, `JPG`, `PNG`.
- **FR-011**: System MUST enforce certificate file size limit of `5MB`.
- **FR-012**: System MUST store certification records for employee profile.
- **FR-013**: System MUST display employee information in employee skill profile.
- **FR-014**: System MUST display total certifications in profile summary.
- **FR-015**: System MUST display skill list with proficiency and validation status.
- **FR-016**: System MUST display skill progression timeline.
- **FR-017**: System MUST allow employee to add/update own skills in profile.
- **FR-018**: Every skill MUST belong to configured `Category` and `Subcategory`.
- **FR-019**: Skill proficiency MUST use only: `Beginner`, `Intermediate`, `Advanced`, `Expert`.
- **FR-020**: Duplicate skill entries for the same employee MUST be prevented.
- **FR-021**: Skills MUST NOT be marked `Manager Approved` without manager action.

### Key Entities *(include if feature involves data)*

- **Employee**: Profile owner with basic employee details.
- **Employee Skill**: Employee-linked skill with category, subcategory, level, validation, and projects worked.
- **Certification**: Employee-linked certification with name, issuer, date, and document.
- **Skill Progress History**: Employee skill level changes over time.
- **Skill**: Belongs to category/subcategory, has proficiency level, evidence.
- **Manager**: Validates skills for team members.
- **Admin**: Manages skill taxonomy and frameworks.

## Non-Negotiables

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

## Constitution Compliance

- [ ] Skill taxonomy follows category → subcategory → skill structure.
- [ ] Standardized proficiency framework implemented.
- [ ] Data validation rules included.
- [ ] Role-based access control enforced.
- [ ] Certification upload constraints defined.
- [ ] Data integrity requirements met.
- [ ] Auditability ensured.
- [ ] System security expectations satisfied.
- [ ] Skill levels standardized.
- [ ] Manager validation required for approved skills.
- [ ] No duplicate skill entries allowed.
- [ ] Certification proof required.
- [ ] Role-based permissions assigned.
- [ ] Data consistency across services maintained.
- [ ] Compliance with company security standards.
- [ ] Audit logs for skill changes maintained.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Employees can update skill profiles in under 5 minutes.
- **SC-002**: Managers validate skills with 95% accuracy.
- **SC-003**: Leadership accesses analytics dashboards in under 10 seconds.
- **SC-004**: System supports 1000 concurrent users without degradation.
- **SC-005**: Skill gap analysis identifies gaps with 90% precision.
- **SC-006**: Employee can upload certification with required fields and supported file type.
- **SC-007**: Uploaded certification is stored in employee profile.
- **SC-008**: Employee can view profile with employee info, certifications count, skills, and progression timeline.
- **SC-009**: Duplicate skill entry is blocked.