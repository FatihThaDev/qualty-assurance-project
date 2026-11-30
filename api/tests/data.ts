export type IssueData = {
  title: string;
  body: string;
};

// A unique title, so parallel tests and repeated runs never clash.
export function uniqueName(): string {
  return 'qa-api-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

// A valid issue. Pass overrides for the fields a test wants to change.
export function makeIssue(overrides: Partial<IssueData> = {}): IssueData {
  return {
    title: uniqueName(),
    body: 'Automated API test',
    ...overrides,
  };
}
