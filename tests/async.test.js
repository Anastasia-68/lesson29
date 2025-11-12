import { describe, it, expect } from 'vitest';
import { fetchData } from '../src/math';


describe('fetchData', () => {
it('resolves with expected data (using async/await)', async () => {
const res = await fetchData();
expect(res).toHaveProperty('ok', true);
expect(res).toHaveProperty('data');
expect(res.data).toHaveProperty('message', 'hello');
});
});