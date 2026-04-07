export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    // Type must be one of these
    'type-enum': [
      2,
      'always',
      [
        'feat',     // New feature
        'fix',      // Bug fix
        'docs',     // Documentation only
        'style',    // Formatting (no logic change)
        'refactor', // Code change (no feat/fix)
        'perf',     // Performance improvement
        'test',     // Tests
        'chore',    // Build/config/tooling
        'revert',   // Revert a commit
        'ci',       // CI/CD changes
      ],
    ],
    // Subject must be lowercase
    'subject-case': [2, 'always', 'lower-case'],
    // Max 72 chars in header
    'header-max-length': [2, 'always', 72],
    // Body must have blank line before it
    'body-leading-blank': [1, 'always'],
  },
}
