import { useState, useEffect } from 'react';
import { Play, Moon, Sun, BookOpen, Save } from 'lucide-react';
import CodeEditor from './components/CodeEditor';
import OutputConsole from './components/OutputConsole';
import { PseudocodeInterpreter } from './utils/pseudocodeInterpreter';
import { JavaScriptRunner } from './utils/javascriptRunner';
import { examples, CodeExample } from './utils/examples';

function App() {
  const [pseudocode, setPseudocode] = useState('');
  const [javascript, setJavascript] = useState('');
  const [pseudocodeOutput, setPseudocodeOutput] = useState<string[]>([]);
  const [pseudocodeError, setPseudocodeError] = useState<string | null>(null);
  const [javascriptOutput, setJavascriptOutput] = useState<string[]>([]);
  const [javascriptError, setJavascriptError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'pseudocode' | 'javascript'>('pseudocode');
  const [theme, setTheme] = useState<'vs-dark' | 'light'>('vs-dark');
  const [showExamples, setShowExamples] = useState(false);

  useEffect(() => {
    const savedPseudocode = localStorage.getItem('pseudocode');
    const savedJavascript = localStorage.getItem('javascript');

    if (savedPseudocode) setPseudocode(savedPseudocode);
    else setPseudocode(examples[0].pseudocode);

    if (savedJavascript) setJavascript(savedJavascript);
    else setJavascript(examples[0].javascript);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
        e.preventDefault();
        handleRun();
      }
      if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        handleSave();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [pseudocode, javascript]);

  const handleRun = () => {
    const pseudoInterpreter = new PseudocodeInterpreter();
    const pseudoResult = pseudoInterpreter.execute(pseudocode);
    setPseudocodeOutput(pseudoResult.output);
    setPseudocodeError(pseudoResult.error);

    const jsRunner = new JavaScriptRunner();
    const jsResult = jsRunner.execute(javascript);
    setJavascriptOutput(jsResult.output);
    setJavascriptError(jsResult.error);
  };

  const handleSave = () => {
    localStorage.setItem('pseudocode', pseudocode);
    localStorage.setItem('javascript', javascript);
    alert('Code saved successfully!');
  };

  const handleClear = () => {
    setPseudocodeOutput([]);
    setPseudocodeError(null);
    setJavascriptOutput([]);
    setJavascriptError(null);
  };

  const loadExample = (example: CodeExample) => {
    setPseudocode(example.pseudocode);
    setJavascript(example.javascript);
    setShowExamples(false);
    handleClear();
  };

  const toggleTheme = () => {
    setTheme(theme === 'vs-dark' ? 'light' : 'vs-dark');
  };

  return (
    <div className={`h-screen flex flex-col ${theme === 'vs-dark' ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <header className={`${theme === 'vs-dark' ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b`}>
        <div className="px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-emerald-400 to-cyan-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">LL</span>
              </div>
              <div>
                <h1 className={`text-2xl font-bold ${theme === 'vs-dark' ? 'text-white' : 'text-gray-900'}`}>
                  LogicLab Playground
                </h1>
                <p className={`text-sm ${theme === 'vs-dark' ? 'text-gray-400' : 'text-gray-600'}`}>
                  Learn logic through pseudocode and JavaScript
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="relative">
                <button
                  onClick={() => setShowExamples(!showExamples)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                    theme === 'vs-dark'
                      ? 'bg-gray-700 hover:bg-gray-600 text-white'
                      : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                  }`}
                >
                  <BookOpen size={18} />
                  Examples
                </button>

                {showExamples && (
                  <div className={`absolute right-0 mt-2 w-64 rounded-lg shadow-xl z-50 ${
                    theme === 'vs-dark' ? 'bg-gray-800 border border-gray-700' : 'bg-white border border-gray-200'
                  }`}>
                    {examples.map((example) => (
                      <button
                        key={example.name}
                        onClick={() => loadExample(example)}
                        className={`w-full text-left px-4 py-3 transition-colors ${
                          theme === 'vs-dark'
                            ? 'hover:bg-gray-700 text-gray-200'
                            : 'hover:bg-gray-100 text-gray-900'
                        } first:rounded-t-lg last:rounded-b-lg`}
                      >
                        {example.name}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                onClick={handleSave}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${
                  theme === 'vs-dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-white'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
                title="Save (Ctrl+S)"
              >
                <Save size={18} />
                Save
              </button>

              <button
                onClick={handleRun}
                className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 text-white rounded-lg font-medium transition-all shadow-lg hover:shadow-xl"
                title="Run Code (Ctrl+Enter)"
              >
                <Play size={18} />
                Run
              </button>

              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg transition-colors ${
                  theme === 'vs-dark'
                    ? 'bg-gray-700 hover:bg-gray-600 text-yellow-400'
                    : 'bg-gray-200 hover:bg-gray-300 text-gray-900'
                }`}
                title="Toggle Theme"
              >
                {theme === 'vs-dark' ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col overflow-hidden">
        <div className="flex-1 flex overflow-hidden">
          <div className="flex-1 flex flex-col border-r border-gray-700">
            <div className={`px-4 py-2 text-sm font-medium ${
              theme === 'vs-dark' ? 'bg-gray-800 text-green-400' : 'bg-gray-100 text-green-600'
            }`}>
              Pseudocode Editor
            </div>
            <div className="flex-1 overflow-hidden">
              <CodeEditor
                value={pseudocode}
                onChange={setPseudocode}
                language="pseudocode"
                theme={theme}
              />
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <div className={`px-4 py-2 text-sm font-medium ${
              theme === 'vs-dark' ? 'bg-gray-800 text-blue-400' : 'bg-gray-100 text-blue-600'
            }`}>
              JavaScript Editor
            </div>
            <div className="flex-1 overflow-hidden">
              <CodeEditor
                value={javascript}
                onChange={setJavascript}
                language="javascript"
                theme={theme}
              />
            </div>
          </div>
        </div>

        <div className="h-64 border-t border-gray-700">
          <OutputConsole
            pseudocodeOutput={pseudocodeOutput}
            pseudocodeError={pseudocodeError}
            javascriptOutput={javascriptOutput}
            javascriptError={javascriptError}
            activeTab={activeTab}
            onTabChange={setActiveTab}
            onClear={handleClear}
          />
        </div>
      </div>
    </div>
  );
}

export default App;
