import { useState, useEffect } from "react"


function App() {
  const [name, setName] = useState("")

  const [names, setNames] = useState(() => {

    const saved = localStorage.getItem("names")
    
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {

    localStorage.setItem("names", JSON.stringify(names))

  }, [names])

  const addName = () => {
    if (name.trim() === "") return
    setNames([...names, name])
    setName("")
  }

  return (
    <div>
      <input
        type="text"
        placeholder="ведите имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={addName}>дбавить</button>

      <div>
        {names.map((n, i) => (
          <div key={i}>{n}</div>
        ))}
      </div>
    </div>
  )
}


export default App
