// Vitest setup file
import { setupChromeMock } from './chrome-mock';

// Setup Chrome API mock globally
setupChromeMock();

// Mock console to reduce test noise (optional)
// global.console = {
//   ...console,
//   log: vi.fn(),
//   debug: vi.fn(),
//   info: vi.fn(),
// };
