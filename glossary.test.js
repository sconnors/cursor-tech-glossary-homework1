import { describe, it, expect } from 'vitest';
import { filterGlossary, glossaryEntries } from './glossary.js';

describe('filterGlossary', () => {
  it('returns all entries when search term is empty', () => {
    const result = filterGlossary('');
    expect(result).toEqual(glossaryEntries);
    expect(result.length).toBe(8);
  });

  it('returns all entries when search term is only whitespace', () => {
    const result = filterGlossary('   ');
    expect(result).toEqual(glossaryEntries);
  });

  it('filters entries by term (case-insensitive)', () => {
    const result = filterGlossary('react');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(entry => 
      entry.term.toLowerCase().includes('react')
    )).toBe(true);
    
    // Test case-insensitive
    const resultUpper = filterGlossary('REACT');
    expect(resultUpper.length).toBe(result.length);
  });

  it('filters entries by description keyword', () => {
    const result = filterGlossary('virtual');
    expect(result.length).toBeGreaterThan(0);
    expect(result.some(entry => 
      entry.description.toLowerCase().includes('virtual')
    )).toBe(true);
  });

  it('filters entries by tag (case-insensitive)', () => {
    const result = filterGlossary('frontend');
    expect(result.length).toBeGreaterThan(0);
    expect(result.every(entry => 
      entry.tags.some(tag => tag.toLowerCase().includes('frontend'))
    )).toBe(true);
    
    // Test case-insensitive
    const resultUpper = filterGlossary('FRONTEND');
    expect(resultUpper.length).toBe(result.length);
  });

  it('returns empty array when no matches found', () => {
    const result = filterGlossary('nonexistentterm123');
    expect(result).toEqual([]);
    expect(result.length).toBe(0);
  });

  it('matches partial terms in any field', () => {
    const result = filterGlossary('js');
    // Should match "JavaScript" tag and "JSX" term
    expect(result.length).toBeGreaterThan(0);
    const hasJSX = result.some(entry => entry.term.toLowerCase().includes('js'));
    const hasJavaScript = result.some(entry => 
      entry.tags.some(tag => tag.toLowerCase().includes('js'))
    );
    expect(hasJSX || hasJavaScript).toBe(true);
  });
});

