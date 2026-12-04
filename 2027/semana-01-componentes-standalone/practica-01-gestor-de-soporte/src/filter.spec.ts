import { describe, expect, it } from 'vitest';
import { filterRequests } from './filter';
import { REQUESTS } from './requests';

describe('Filtro del workspace', () => {
  it.each([
    ['all', [1, 2, 3, 4]],
    ['open', [1, 2]],
    ['in_progress', [3]],
    ['resolved', [4]],
    ['cerrado-mal-escrito', []],
  ])('devuelve los identificadores esperados para %s', (value, expected) => {
    expect(filterRequests(REQUESTS, value).map(request => request.id)).toEqual(expected);
  });

  it('conserva los datos de entrada al cambiar de filtro', () => {
    const input = Object.freeze([...REQUESTS]);
    filterRequests(input, 'open');
    expect(input).toEqual(REQUESTS);
  });
});
