export interface RunnerResult {
  output: string[];
  error: string | null;
}

export class JavaScriptRunner {
  execute(code: string): RunnerResult {
    const output: string[] = [];
    let error: string | null = null;

    const originalConsoleLog = console.log;
    const originalConsoleError = console.error;
    const originalConsoleWarn = console.warn;

    const captureLog = (...args: any[]) => {
      output.push(args.map(arg =>
        typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
      ).join(' '));
    };

    try {
      const customConsole = {
        log: captureLog,
        error: captureLog,
        warn: captureLog,
      };

      const wrappedCode = `
        (function() {
          const console = arguments[0];
          ${code}
        })
      `;

      const func = eval(wrappedCode);
      func(customConsole);

    } catch (err) {
      error = err instanceof Error ? err.message : 'Unknown error occurred';
    } finally {
      console.log = originalConsoleLog;
      console.error = originalConsoleError;
      console.warn = originalConsoleWarn;
    }

    return { output, error };
  }
}
