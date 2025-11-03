import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RegistrationForm from "./components/RegistrationForm";
import UserDataPage from "./components/UserDataPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<RegistrationForm />} />
        <Route path="/userdata" element={<UserDataPage />} />
      </Routes>
    </Router>
  );
}

export default App;
