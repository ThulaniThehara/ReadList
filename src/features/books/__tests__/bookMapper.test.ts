import { detailsToSummary, mapSearchDoc, mapWorkToDetails, normalizeDescription } from '../utils/bookMapper';

describe('normalizeDescription', () => {
  it('returns a plain string as is', () => {
    expect(normalizeDescription('A story.')).toBe('A story.');
  });

  it('unwraps the { value } shape', () => {
    expect(normalizeDescription({ value: 'Wrapped.' })).toBe('Wrapped.');
  });

  it('returns undefined for missing or blank descriptions', () => {
    expect(normalizeDescription(undefined)).toBeUndefined();
    expect(normalizeDescription('   ')).toBeUndefined();
  });
});

describe('mapSearchDoc', () => {
  it('maps raw fields and defaults missing authors to an empty list', () => {
    expect(mapSearchDoc({ key: '/works/OL1W', title: 'Dune', cover_i: 7 })).toEqual({
      id: '/works/OL1W',
      title: 'Dune',
      authors: [],
      firstPublishYear: undefined,
      coverId: 7,
    });
  });
});

describe('mapWorkToDetails', () => {
  it('skips the -1 cover marker and normalises the description', () => {
    const details = mapWorkToDetails(
      { key: '/works/OL1W', title: 'Dune', description: { value: 'Sand.' }, covers: [-1, 9] },
      ['Frank Herbert'],
    );
    expect(details.coverId).toBe(9);
    expect(details.description).toBe('Sand.');
    expect(details.subjects).toEqual([]);
    expect(details.authors).toEqual(['Frank Herbert']);
  });
});

describe('detailsToSummary', () => {
  const details = {
    id: '/works/OL1W',
    title: 'Dune',
    subjects: ['Sci-fi'],
    authors: ['Frank Herbert'],
    coverId: 9,
  };

  it('keeps the snapshot fields and extracts the year from a long date', () => {
    expect(detailsToSummary({ ...details, firstPublishDate: 'August 1965' })).toEqual({
      id: '/works/OL1W',
      title: 'Dune',
      authors: ['Frank Herbert'],
      firstPublishYear: 1965,
      coverId: 9,
    });
  });

  it('leaves the year undefined when there is no date', () => {
    expect(detailsToSummary(details).firstPublishYear).toBeUndefined();
  });
});
