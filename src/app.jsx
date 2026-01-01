import { useState } from 'preact/hooks'
import 'bootstrap/dist/css/bootstrap.min.css'
import './app.css'

export function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="container-fluid">
      <header className="bg-primary text-white text-center py-5">
        <h1>Welcome to My  Website</h1>
        <p className="lead">Built with Bootstrap and JSX</p>
      </header>

      <main className="py-5">
        <div className="container">
          <section className="row mb-5">
            <div className="col-md-6">
              <h2>About Us</h2>
              <p>Hii my name is abhay. It showcases various Bootstrap components and layouts.</p>
            </div>
            <div className="col-md-6">
              <h2>Features</h2>
              <ul className="list-group">
                <li className="list-group-item">Responsive Design</li>
                <li className="list-group-item">Bootstrap Components</li>
                <li className="list-group-item">JSX Syntax</li>
              </ul>
            </div>
          </section>

          <section className="row mb-5">
            <div className="col-12">
              <h2>Interactive Counter</h2>
              <div className="card">
                <div className="card-body text-center">
                  <button className="btn btn-primary" onClick={() => setCount((count) => count + 1)}>
                    Count is {count}
                  </button>
                  <p className="mt-3">Click the button to increase the count!</p>
                </div>
              </div>
            </div>
          </section>

          <section className="row">
            <div className="col-12">
              <h2>Contact</h2>
              <form>
                <div className="mb-3">
                  <label htmlFor="name" className="form-label">Name</label>
                  <input type="text" className="form-control" id="name" />
                </div>
                <div className="mb-3">
                  <label htmlFor="email" className="form-label">Email</label>
                  <input type="email" className="form-control" id="email" />
                </div>
                <button type="submit" className="btn btn-success">Submit</button>
              </form>
            </div>
          </section>
        </div>
      </main>

      
    </div>
  )
}
