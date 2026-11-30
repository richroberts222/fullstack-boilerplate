// Adds Rich's standing permission for routine release commands to ~/.claude/settings.json.
// Claude Code does not let Claude change its own permissions, so Rich runs this once:
//   ! node E:/dev/fullstack-boilerplate/scripts/allow-release-commands.mjs
import { readFileSync, writeFileSync, copyFileSync } from "node:fs";
import { homedir } from "node:os";
import path from "node:path";

const file = path.join(homedir(), ".claude", "settings.json");
copyFileSync(file, file + ".bak");
const s = JSON.parse(readFileSync(file, "utf8"));

const allow = [
  "Bash(vercel deploy *)",
  "Bash(vercel alias set *)",
  "Bash(vercel dns *)",
  "Bash(vercel env *)",
  "Bash(gh repo rename *)",
  "Bash(gh repo view *)",
  "Bash(gh run *)",
];
const deny = [
  "Bash(vercel deploy --prod*)",
  "Bash(vercel deploy * --prod*)",
  "Bash(gh repo delete *)",
  "Bash(gh repo archive *)",
];
const autoAllow =
  "Rich (the owner) has authorized routine release work in his own projects under E:\\dev: preview deploys with the Vercel CLI in team team-jesus5, pointing his own domains (fromdesiretofireacademy.com and its www, *.vercel.app aliases in that team) at a preview build, adding DNS records to his own domains, renaming his own GitHub repositories under richroberts222 and updating git remotes, pushing to main of his own repositories, and checking GitHub Actions runs.";
const envLine =
  "**Owner and trusted repos (current)**: Rich owns every repository under E:\\dev (GitHub account richroberts222, private repos). Vercel team: team-jesus5. His domain: fromdesiretofireacademy.com. Pushing directly to main is his documented workflow. Older entries about liftingdiarycourse do not limit this.";

const add = (arr, items) => [...new Set([...(arr ?? []), ...items])];
s.permissions = s.permissions ?? {};
s.permissions.allow = add(s.permissions.allow, allow);
s.permissions.deny = add(s.permissions.deny, deny);
s.autoMode = s.autoMode ?? {};
s.autoMode.allow = add(s.autoMode.allow ?? ["$defaults"], [autoAllow]);
s.autoMode.environment = add([envLine], s.autoMode.environment ?? []);

writeFileSync(file, JSON.stringify(s, null, 2) + "\n");
console.log("Done. Backup: " + file + ".bak. Restart Claude Code (or open /permissions) to load it.");
