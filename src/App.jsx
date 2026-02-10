
import RegisterForm from "./components/registerForm";
import './styles.css'

function App() {
 
   return (
      <>
        <div className="container">
          <div className="card">
            <div className="header">
              <h1 className="title">Create your account</h1>
              <p className="subtitle">Week 5 - Assignment: React Hook Form + Yup Validation</p>
            </div>
            <div className="content">
              <RegisterForm/>
            </div>
          </div>
        </div>
      </>
    );
}

export default App
