#!/usr/bin/env node
// Single verification command: lint, types, every test:* script, production build.
// Runs every stage even when one fails, so an existing backlog in one stage does
// not hide a new failure in another. Exits 1 if any stage failed.
//
// Usage (from web/): npm run verify

import { spawnSync } from 'node:child_process'
import { readFileSync } from 'node:fs'

const { scripts } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))
const tests = Object.keys(scripts).filter((name) => name.startsWith('test:'))
const stages = ['lint', 'typecheck', ...tests, 'build']

const failed = []
for (const name of stages) {
  process.stdout.write(`\n=== ${name}\n`)
  const { status } = spawnSync('npm', ['run', '--silent', name], { stdio: 'inherit' })
  if (status !== 0) failed.push(name)
}

process.stdout.write(`\n=== verify: ${stages.length - failed.length} of ${stages.length} stages passed\n`)
if (failed.length > 0) {
  process.stdout.write(`Failed: ${failed.join(', ')}\n`)
  process.exit(1)
}
