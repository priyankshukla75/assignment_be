type RobotsRule = { allow: boolean; path: string };
type RobotsGroup = { agents: string[]; rules: RobotsRule[] };

export function isPathAllowedByRobots(
  content: string,
  path: string,
  userAgent = 'SiteAuditPro',
): boolean {
  const groups: RobotsGroup[] = [];
  let current: RobotsGroup | undefined;

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.split('#', 1)[0]?.trim();
    if (!line) continue;
    const separator = line.indexOf(':');
    if (separator < 0) continue;
    const directive = line.slice(0, separator).trim().toLowerCase();
    const value = line.slice(separator + 1).trim();
    if (directive === 'user-agent' && value) {
      if (!current || current.rules.length > 0) {
        current = { agents: [], rules: [] };
        groups.push(current);
      }
      current.agents.push(value.toLowerCase());
    } else if (
      current &&
      value &&
      (directive === 'allow' || directive === 'disallow')
    ) {
      current.rules.push({ allow: directive === 'allow', path: value });
    }
  }

  const agent = userAgent.toLowerCase();
  const specific = groups.filter((group) =>
    group.agents.some((candidate) => candidate !== '*' && agent.includes(candidate)),
  );
  const applicable =
    specific.length > 0
      ? specific
      : groups.filter((group) => group.agents.includes('*'));
  const matchingRules = applicable
    .flatMap((group) => group.rules)
    .filter((rule) => ruleMatches(rule.path, path))
    .sort((left, right) => right.path.length - left.path.length);
  if (matchingRules.length === 0) return true;
  const longestMatch = matchingRules[0]?.path.length ?? 0;
  const tied = matchingRules.filter((rule) => rule.path.length === longestMatch);
  return tied.some((rule) => rule.allow);
}

function ruleMatches(pattern: string, path: string): boolean {
  const anchored = pattern.endsWith('$');
  const source = anchored ? pattern.slice(0, -1) : pattern;
  const expression = source
    .split('*')
    .map((part) => part.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'))
    .join('.*');
  return new RegExp(`^${expression}${anchored ? '$' : ''}`).test(path);
}
