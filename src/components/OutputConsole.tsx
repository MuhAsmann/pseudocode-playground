import { Terminal } from 'lucide-react';

interface OutputConsoleProps {
  pseudocodeOutput: string[];
  pseudocodeError: string | null;
  javascriptOutput: string[];
  javascriptError: string | null;
  activeTab: 'pseudocode' | 'javascript';
  onTabChange: (tab: 'pseudocode' | 'javascript') => void;
  onClear: () => void;
}

export default function OutputConsole({
  pseudocodeOutput,
  pseudocodeError,
  javascriptOutput,
  javascriptError,
  activeTab,
  onTabChange,
  onClear,
}: OutputConsoleProps) {
  const currentOutput = activeTab === 'pseudocode' ? pseudocodeOutput : javascriptOutput;
  const currentError = activeTab === 'pseudocode' ? pseudocodeError : javascriptError;

  return (
    <div className="flex flex-col h-full bg-gray-900 text-gray-100">
      <div className="flex items-center justify-between border-b border-gray-700 bg-gray-800">
        <div className="flex">
          <button
            onClick={() => onTabChange('pseudocode')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'pseudocode'
                ? 'bg-gray-900 text-green-400 border-b-2 border-green-400'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            Pseudocode Output
          </button>
          <button
            onClick={() => onTabChange('javascript')}
            className={`px-4 py-2 text-sm font-medium transition-colors ${
              activeTab === 'javascript'
                ? 'bg-gray-900 text-blue-400 border-b-2 border-blue-400'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            JavaScript Output
          </button>
        </div>
        <button
          onClick={onClear}
          className="px-4 py-2 text-sm text-gray-400 hover:text-gray-200 transition-colors"
        >
          Clear
        </button>
      </div>

      <div className="flex-1 overflow-auto p-4 font-mono text-sm">
        {currentError ? (
          <div className="text-red-400 mb-2">
            <span className="font-semibold">Error:</span> {currentError}
          </div>
        ) : null}

        {currentOutput.length === 0 && !currentError ? (
          <div className="flex items-center gap-2 text-gray-500">
            <Terminal size={16} />
            <span>No output yet. Run your code to see results here.</span>
          </div>
        ) : (
          currentOutput.map((line, index) => (
            <div key={index} className="text-gray-200 leading-relaxed">
              {line}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
