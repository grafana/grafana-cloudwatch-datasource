import { CloudWatchLogsQuery } from '../../types';

// Matches a CWLI query that begins with a SOURCE command. Mirrors the backend regex in
// pkg/cloudwatch/log_actions.go (sourceCommandRegex).
const SOURCE_COMMAND_REGEX = /^\s*source\s+/i;

// A CWLI query (an undefined query language means CWLI) whose expression starts with a SOURCE command.
export function startsWithSourceCommand(query: Pick<CloudWatchLogsQuery, 'queryLanguage' | 'expression'>): boolean {
  const isCWLIQuery = query.queryLanguage === 'CWLI' || query.queryLanguage === undefined;
  return isCWLIQuery && SOURCE_COMMAND_REGEX.test(query.expression ?? '');
}
