import {useState} from 'react'

function App() {
  const [title, setTitle] = useState("");
  const [type, setType] = useState("");

  return (
    <form>
      <div className="my-3">
        <label htmlFor="title" className="form-label">Tytuł filmu</label>
        <input type="text" className="form-control" id="title" value={title}
               onChange={(e) => setTitle(e.target.value)}/>
      </div>
      <div className="my-3">
        <label htmlFor="type" className="form-label">Rodzaj</label>
        <select id="type" className="form-control" value={type} onChange={(e) => setType(e.target.value)}>
          <option value=""></option>
          <option value="1">Komedia</option>
          <option value="2">Obyczajowy</option>
          <option value="3">Sensacyjny</option>
          <option value="4">Horror</option>
        </select>
      </div>
      <button type="button" className="btn btn-primary my-3"
              onClick={() => console.log({tytul: title, kategoria: type})}>Dodaj
      </button>
    </form>
  )
}

export default App
