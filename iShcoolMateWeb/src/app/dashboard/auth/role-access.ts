export const SCHOOL_ROLE_CATALOG = [
  { role: 'SUPER_ADMIN', label: 'Super Admin', category: 'System Administration', level: 1 },
  { role: 'SCHOOL_ADMIN', label: 'School Admin', category: 'System Administration', level: 2 },
  { role: 'PRINCIPAL', label: 'Principal', category: 'School Management', level: 3 },
  { role: 'VICE_PRINCIPAL', label: 'Vice Principal', category: 'School Management', level: 4 },
  { role: 'ADMINISTRATOR', label: 'Administrator', category: 'School Management', level: 5 },
  { role: 'ACADEMIC_SUPERVISOR', label: 'Academic Supervisor', category: 'Academic Staff', level: 6 },
  { role: 'SCHOOL_SUPERVISOR', label: 'School Supervisor', category: 'Academic Staff', level: 7 },
  { role: 'CLASS_INCHARGE', label: 'Class In-charge', category: 'Academic Staff', level: 8 },
  { role: 'TEACHER', label: 'Teacher', category: 'Academic Staff', level: 9 },
  { role: 'ACCOUNTANT', label: 'Accountant', category: 'Administrative & Support Staff', level: 10 },
  { role: 'GUARDIAN', label: 'Guardian', category: 'Parents / Guardians', level: 11 },
  { role: 'STUDENT', label: 'Student', category: 'Students', level: 12 }
] as const;

export type CanonicalSchoolRole = typeof SCHOOL_ROLE_CATALOG[number]['role'];
type LegacySchoolRole = 'ADMIN' | 'SUPERVISOR' | 'STAFF' | 'PARENT';
export type SchoolRole = CanonicalSchoolRole | LegacySchoolRole;

const ROLE_LEVELS: Record<CanonicalSchoolRole, number> = Object.fromEntries(
  SCHOOL_ROLE_CATALOG.map(({ role, level }) => [role, level])
) as Record<CanonicalSchoolRole, number>;

const LEGACY_ROLE_MAP: Record<LegacySchoolRole, CanonicalSchoolRole> = {
  ADMIN: 'SCHOOL_ADMIN',
  SUPERVISOR: 'SCHOOL_SUPERVISOR',
  STAFF: 'ACCOUNTANT',
  PARENT: 'GUARDIAN'
};

export function normalizeSchoolRole(role: SchoolRole): CanonicalSchoolRole {
  return Object.prototype.hasOwnProperty.call(LEGACY_ROLE_MAP, role)
    ? LEGACY_ROLE_MAP[role as LegacySchoolRole]
    : role as CanonicalSchoolRole;
}

export function getSchoolRoleLabel(role: SchoolRole): string {
  const canonicalRole = normalizeSchoolRole(role);
  return SCHOOL_ROLE_CATALOG.find(item => item.role === canonicalRole)?.label ?? canonicalRole;
}

export function hasRoleAccess(roles: readonly SchoolRole[], requiredRole: SchoolRole): boolean {
  const requiredLevel = ROLE_LEVELS[normalizeSchoolRole(requiredRole)];
  return roles.some(role => ROLE_LEVELS[normalizeSchoolRole(role)] <= requiredLevel);
}

export function canAssignSchoolRole(roles: readonly SchoolRole[], targetRole: CanonicalSchoolRole): boolean {
  if (roles.some(role => normalizeSchoolRole(role) === 'SUPER_ADMIN')) return true;
  const highestAccountabilityLevel = Math.min(
    Infinity,
    ...roles.map(role => ROLE_LEVELS[normalizeSchoolRole(role)])
  );
  return highestAccountabilityLevel < ROLE_LEVELS[targetRole];
}
