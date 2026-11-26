import { describe, expect, it } from 'vitest';
import { appName } from './app-info';

describe('nome do produto', () => {
  it('tem o nome provisório em um só lugar', () => {
    expect(appName).toBe('ProjetoFreelancer');
  });
});
