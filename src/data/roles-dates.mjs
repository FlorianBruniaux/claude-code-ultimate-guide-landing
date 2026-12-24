// The evidence review is shared. A new exercise only dates the profile it changes.

export const ROLES_MODIFIED_DATE = '2026-08-31'
export const FDE_MODIFIED_DATE = '2026-12-24'

export const SECTION_DATES = {
  // resolveLastmod uses the first matching prefix.
  '/roles/forward-deployed-engineer/': FDE_MODIFIED_DATE,
  '/roles/': ROLES_MODIFIED_DATE,
}
