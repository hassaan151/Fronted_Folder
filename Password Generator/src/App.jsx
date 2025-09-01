import React, { useState, useCallback, useEffect, useRef } from 'react';

function App() {
  const [password, setPassword] = useState('');
  const [length, setLength] = useState(10);
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false);
  const passwordRef = useRef(null);

  const passwordGenerator = useCallback(() => {
    let str = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz';
    if (numberAllowed) str += '0123456789';
    if (charAllowed) str += '!@#$%^&*()_=+{}[]<>?';

    let pass = '';
    for (let i = 0; i < length; i++) {
      const charIndex = Math.floor(Math.random() * str.length);
      pass += str.charAt(charIndex);
    }
    setPassword(pass);
  }, [length, numberAllowed, charAllowed]);

  const copyPasswordClipboard = useCallback(() => {  
    if (passwordRef.current) {
      passwordRef.current.select();djHS
      passwordRef.current.setSelectionRange(0, 15);
      navigator.clipboard.writeText(password);
    }
  }, [password]);

  useEffect(() => {
    passwordGenerator();
  }, [length, numberAllowed, charAllowed, passwordGenerator]);

  return (
    <div className='box'>
      <h1>Password Generator</h1>

      <input
        type="text"
        value={password}
        readOnly
        ref={passwordRef}
        
      />

      <button style={{backgroundColor : 'rgb(88, 154, 230)'}} onClick={copyPasswordClipboard} >
        Copy
      </button>

      <br /><br />

      <input
        type="range"
        min="4"
        max="16"
        value={length}
        onChange={(e) => setLength(Number(e.target.value))}
      />
      <span> Length: {length} </span>

      <div>
        <input
          type="checkbox"
          id="numberInput"
          checked={numberAllowed}
          onChange={() => setNumberAllowed((prev) => !prev)}
        />
        <label htmlFor="numberInput">Numbers</label>
      </div>

      <div>
        <input
          type="checkbox"
          id="characterInput"
          checked={charAllowed}
          onChange={() => setCharAllowed((prev) => !prev)}
        />
        <label htmlFor="characterInput">Characters</label>
      </div>
    </div>
  );
}

export default App;
