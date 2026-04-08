#!/usr/bin/env node

const userAgent = process.env.npm_config_user_agent || '';
const isPnpm = userAgent.startsWith('pnpm/');

if (!isPnpm) {
  console.error('\nThis project is configured to use pnpm only.');
  console.error('Please run: pnpm install\n');
  process.exit(1);
}
