import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { getUser } from '../src/math';


describe('getUser (mock fetch)', () => {
const fakeResponse = { id: 1, name: 'Alice' };


beforeEach(() => {
// мокируем глобальный fetch
globalThis.fetch = vi.fn(() => Promise.resolve({
ok: true,
json: () => Promise.resolve(fakeResponse),
}));
});


afterEach(() => {
vi.restoreAllMocks();
delete globalThis.fetch;
});


it('returns parsed user data', async () => {
const user = await getUser(1);
expect(fetch).toHaveBeenCalled();
expect(user).toEqual(fakeResponse);
});
});