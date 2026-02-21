import { useState, useCallback, useEffect, useRef } from 'react'

function App() {
  const [length, setLength] = useState(12)
  const [numberAllowed, setNumberAllowed] = useState(false);
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState("")
  const [tiltStyle, setTiltStyle] = useState({})

  const cardRef = useRef(null)
  const passwordRef = useRef(null)

  // --- Password Generator Logic ---
  const passwordGenerator = useCallback(() => {
    let pass = ""
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
    if (numberAllowed) str += "0123456789"
    if (charAllowed) str += "!@#$%^&*-_+=[]{}~`"

    for (let i = 1; i <= length; i++) {
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed])

  const copyPasswordToClipboard = useCallback(() => {
    passwordRef.current?.select();
    passwordRef.current?.setSelectionRange(0, 999);
    window.navigator.clipboard.writeText(password)
  }, [password])

  useEffect(() => {
    passwordGenerator()
  }, [length, numberAllowed, charAllowed, passwordGenerator])

  // --- 3D Tilt Logic ---
  const handleMouseMove = (e) => {
    const card = cardRef.current
    const rect = card.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    const rotateX = ((y - centerY) / centerY) * 10 // max 10deg tilt
    const rotateY = ((x - centerX) / centerX) * 10

setTiltStyle({
  transform: `rotateX(${-rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`,
  transition: 'transform 0.1s ease-out'
})

  }

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 0.5s ease-out'
    })
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-700 via-pink-600 to-orange-500 p-6">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={tiltStyle}
        className="w-full max-w-lg bg-gray-900 rounded-3xl shadow-2xl p-8 border-4 border-gradient-to-br from-green-400 to-blue-500"
      >
        <h1 className="text-4xl font-extrabold text-center mb-8 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-pink-500 to-purple-500 animate-pulse">
          🔒 Password Generator 🔑
        </h1>

        <div className="flex mb-6 rounded-xl overflow-hidden shadow-xl border border-gray-700">
          <input
            type="text"
            value={password}
            className="flex-1 py-4 px-6 text-2xl font-mono outline-none bg-gradient-to-r from-purple-200 via-pink-200 to-yellow-200 text-gray-900 font-semibold"
            placeholder="Your Password"
            readOnly
            ref={passwordRef}
          />
          <button
            onClick={copyPasswordToClipboard}
            className="bg-gradient-to-br from-green-400 to-blue-500 text-white px-6 py-2 font-bold hover:scale-110 hover:shadow-[0_0_25px_rgba(0,255,255,0.7)] transition-transform duration-300"
          >
            Copy
          </button>
        </div>

        <div className="space-y-5 text-white">
          <div className="flex items-center gap-4">
            <label className="flex-1 font-medium text-lg">Length: {length}</label>
            <input
              type="range"
              min={6}
              max={100}
              value={length}
              onChange={(e) => setLength(e.target.value)}
              className="w-2/3 h-3 cursor-pointer accent-pink-400"
            />
          </div>

          <div className="flex items-center gap-6 text-lg">
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={numberAllowed}
                id="numberInput"
                onChange={() => setNumberAllowed(prev => !prev)}
                className="accent-green-400 w-5 h-5"
              />
              <label htmlFor="numberInput">Numbers</label>
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={charAllowed}
                id="characterInput"
                onChange={() => setCharAllowed(prev => !prev)}
                className="accent-yellow-400 w-5 h-5"
              />
              <label htmlFor="characterInput">Characters</label>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App