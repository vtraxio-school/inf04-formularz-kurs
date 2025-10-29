import {useState} from 'react'

function App() {
  const [courses, setCourses] = useState(["Programowanie w C#", "Angular dla początkujących", "Kurs Django"]);
  const [name, setName] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("");

  const pressed = () => {
    console.log(name)
    console.log(courses[(Number.parseInt(selectedCourse) ?? Number.MIN_SAFE_INTEGER) - 1] ?? "Nieprawidłowy numer kursu")
  }

  return (
    <div>
      <h2>Liczba kursów: {courses.length}</h2>
      <ol>
        {courses.map((course) => (
          <li key={course}>{course}</li>
        ))}
      </ol>

      <form>
        <div className="my-3">
          <label htmlFor="title" className="form-label">Imię i nazwisko:</label>
          <input type="text" className="form-control" id="title" value={name}
                 onChange={(e) => setName(e.target.value)}/>
        </div>
        <div className="my-3">
          <label htmlFor="type" className="form-label">Number kursu:</label>
          <input type="number" className="form-control" id="type" value={selectedCourse}
                 onChange={(e) => setSelectedCourse(e.target.value)}/>
        </div>
        <button type="button" className="btn btn-primary my-3" onClick={pressed}>Zapisz do kursu</button>
      </form>
    </div>
  )
}

export default App
