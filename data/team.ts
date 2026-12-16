export interface TeamMember {
  id: number;
  name_ar: string;
  name_en: string;
  role_ar: string;
  role_en: string;
  image: string;
  musnadSymbol: string;
  linkedin?: string;
  twitter?: string;
}

/**
 * Populate real Not Null team profiles here, then enable
 * `showTeamSection: true` in `data/site.ts`.
 */
export const TEAM_MEMBERS: TeamMember[] = [];
