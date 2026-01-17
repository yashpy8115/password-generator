import { useState, useCallback, useEffect, useRef } from "react";


function App() {
  const [length, setLength] = useState(12);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const [password, setPassword] = useState("");
  const [copied, setCopied] = useState(false);

  /* State for the saves list (Max 5) */
  const [savedPasswords, setSavedPasswords] = useState([]);

  // Ref for the password input to handle selection
  const passwordRef = useRef(null);

  /* Logic to generate password */
  const passwordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (numberAllowed) str += "0123456789";
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`";

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(char);
    }
    setPassword(pass);
    setCopied(false); // Reset copy status on new generation
  }, [length, numberAllowed, charAllowed, setPassword]);

  /* Logic to copy password */
  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password);
    setCopied(true);
    
    // Reset "Copied" status after 2 seconds
    setTimeout(() => {
      setCopied(false); 
    }, 2000);
  }, [password]);

  /* Logic to save password */
  const savePassword = () => {
    if (!password) return;
    
    setSavedPasswords((prev) => {
      // Avoid duplicates if desired, or allow them. 
      // User requirement: "only 5 sets of passwords should be saved"
      // We will treat it as a queue: new ones added, old ones removed if > 5.
      const updated = [password, ...prev];
      if (updated.length > 5) {
        updated.pop(); // Remove the oldest (last item)
      }
      return updated;
    });
  };

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className="w-full h-screen bg-slate-950 flex flex-col justify-center items-center font-sans text-slate-200 selection:bg-indigo-500 selection:text-white">
      {/* Main Card */}
      <div className="w-full max-w-md bg-slate-900 rounded-2xl shadow-2xl border border-slate-800 overflow-hidden">
        {/* Header */}
        <div className="bg-slate-800/50 p-6 border-b border-slate-700/50 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/10 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6 text-indigo-400"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-4"/></svg>
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">
              Password Generator
            </h1>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Display Area */}
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <div
                className={`w-2 h-2 rounded-full ${
                  password
                    ? "bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]"
                    : "bg-slate-600"
                }`}
              ></div>
            </div>
            <input
              type="text"
              value={password}
              className="w-full bg-slate-950 text-emerald-400 text-lg font-mono py-4 pl-10 pr-24 rounded-xl border border-slate-700 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 outline-none transition-all duration-300 shadow-inner"
              placeholder="Password"
              readOnly
              ref={passwordRef}
            />

            <div className="absolute inset-y-0 right-1 flex items-center gap-1">
              <button
                onClick={passwordGenerator}
                className="p-2 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer"
                title="Regenerate"
              >
               <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>
              </button>
              <button
                onClick={copyPasswordToClipboard}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 cursor-pointer ${
                  copied
                    ? "bg-emerald-500/10 text-emerald-400"
                    : "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/20"
                }`}
              >
                {copied ? <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg> : <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>

          {/* Controls */}
          <div className="space-y-6">
            {/* Length Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <label className="text-sm font-medium text-slate-400">
                  Password Length
                </label>
                <span className="text-xl font-bold text-indigo-400 tabular-nums">
                  {length}
                </span>
              </div>
              <input
                type="range"
                min={6}
                max={50}
                value={length}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-indigo-500 hover:accent-indigo-400 transition-all"
                onChange={(e) => setLength(Number(e.target.value))}
              />
              <div className="flex justify-between text-xs text-slate-600 font-mono">
                <span>6</span>
                <span>50</span>
              </div>
            </div>

            {/* Checkboxes */}
            <div className="grid grid-cols-2 gap-4">
              <label
                className={`
                flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-200 group
                ${
                  numberAllowed
                    ? "bg-indigo-500/5 border-indigo-500/30"
                    : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                }
              `}
              >
                <span
                  className={`text-sm font-medium ${
                    numberAllowed
                      ? "text-indigo-300"
                      : "text-slate-400 group-hover:text-slate-300"
                  }`}
                >
                  Numbers
                </span>
                <div
                  className={`
                    w-5 h-5 rounded flex items-center justify-center transition-colors
                    ${
                      numberAllowed
                        ? "bg-indigo-500 text-white"
                        : "bg-slate-700"
                    }
                `}
                >
                  <input
                    type="checkbox"
                    defaultChecked={numberAllowed}
                    id="numberInput"
                    onChange={() => setNumberAllowed((prev) => !prev)}
                    className="hidden"
                  />
                  {numberAllowed && <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>}
                </div>
              </label>

              <label
                className={`
                flex items-center justify-between p-4 rounded-xl border cursor-pointer transition-all duration-200 group
                ${
                  charAllowed
                    ? "bg-indigo-500/5 border-indigo-500/30"
                    : "bg-slate-800/50 border-slate-700 hover:border-slate-600"
                }
              `}
              >
                <span
                  className={`text-sm font-medium ${
                    charAllowed
                      ? "text-indigo-300"
                      : "text-slate-400 group-hover:text-slate-300"
                  }`}
                >
                  Symbols
                </span>
                <div
                  className={`
                    w-5 h-5 rounded flex items-center justify-center transition-colors
                    ${charAllowed ? "bg-indigo-500 text-white" : "bg-slate-700"}
                `}
                >
                  <input
                    type="checkbox"
                    defaultChecked={charAllowed}
                    id="characterInput"
                    onChange={() => setCharAllowed((prev) => !prev)}
                    className="hidden"
                  />
                  {charAllowed && <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6 9 17l-5-5"/></svg>}
                </div>
              </label>
            </div>

             {/* Save Button */}
             <button
              onClick={savePassword}
              disabled={!password}
              className="w-full py-3 bg-slate-800/50 hover:bg-slate-800 text-indigo-400 hover:text-indigo-300 font-semibold rounded-xl border border-slate-700 hover:border-indigo-500/50 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed text-sm uppercase tracking-wider"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>
              Save Password
            </button>

            {/* Saved Passwords History */}
            {savedPasswords.length > 0 && (
              <div className="mt-6 pt-6 border-t border-slate-700/50">
                <h3 className="text-sm font-medium text-slate-400 mb-3 flex items-center gap-2">
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 12"/></svg>
                  Recent Saved (Max 5)
                </h3>
                <div className="space-y-2">
                  {savedPasswords.map((pwd, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-3 bg-slate-950/50 rounded-lg border border-slate-800/50 group hover:border-slate-700 transition-all"
                    >
                      <span className="font-mono text-emerald-400/80 text-sm truncate mr-4">
                        {pwd}
                      </span>
                      <button
                        onClick={() => {
                           window.navigator.clipboard.writeText(pwd);
                        }}
                        className="text-slate-500 hover:text-indigo-400 transition-colors p-1"
                        title="Copy"
                      >
                         <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
