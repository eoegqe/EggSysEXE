// Builds the user-info payload exposed to app iframes via EggSys.UserInfo().
// Sourced from the user's E-Account so apps get authoritative profile data.
export function buildEggSysUserInfo(eAccount) {
  if (!eAccount) return null;
  return {
    username: eAccount.username || null,
    role: eAccount.admin_role || 'none',
    bio: eAccount.bio || null
  };
}