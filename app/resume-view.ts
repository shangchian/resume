export const yuchenProfile = "yuchen-manager";

export type ResumeQuery = Record<string, string | string[] | undefined>;
export type ResumeMode = "compact" | "detail";
export type ResumeView = {
  profile?: typeof yuchenProfile;
  edition?: "application" | "full";
  initialResumeMode: ResumeMode;
  publicOnly: boolean;
  showProfileBackup: boolean;
};

export function getResumeView(query: ResumeQuery, editorByDefault = false): ResumeView {
  const profile = query.profile === yuchenProfile ? yuchenProfile : undefined;
  const detailed = query.resume === "detail" || query.view === "detail";
  return {
    profile,
    edition: profile ? (detailed ? "full" : "application") : undefined,
    initialResumeMode: profile || detailed ? "detail" : "compact",
    publicOnly: profile !== undefined || !(editorByDefault || query.mode === "edit"),
    showProfileBackup: profile !== undefined && query.mode === "edit",
  };
}
