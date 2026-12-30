import assert from 'node:assert/strict'
import test from 'node:test'
import { groupByLetter } from './glossary-data.ts'
import { SEARCH_INDEX } from './search-index.ts'

test('glossary search results target canonical term pages', () => {
  const cases = [
    ['MCP (Model Context Protocol)', '/glossary/mcp-model-context-protocol/'],
    ['CLAUDE.md', '/glossary/claudemd/'],
    ['Claude Sonnet 4.6', '/glossary/claude-sonnet-46/'],
    ['Claude Sonnet 5.5', '/glossary/claude-sonnet-55/'],
    ['Sub-agent', '/glossary/subagent/'],
  ]
  for (const [title, url] of cases) {
    const result = SEARCH_INDEX.find(entry => entry.title === title && entry.category.startsWith('Glossary'))
    assert.equal(result?.url, url, title)
  }
})

test('glossary search includes the unhyphenated subagent alias', () => {
  const result = SEARCH_INDEX.find(entry => entry.title === 'Sub-agent' && entry.category.startsWith('Glossary'))
  assert.match(result?.keywords ?? '', /\bsubagent\b/)
})

test('alphabetical groups sort late additions within the letter', () => {
  const entry = (term: string) => ({ term, definition: 'Example.', category: 'Workflow', subcategory: 'Example' })
  assert.deepEqual(groupByLetter([entry('Context'), entry('Circuit breaker')]).get('C')?.map(t => t.term), ['Circuit breaker', 'Context'])
})
