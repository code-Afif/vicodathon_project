import { BrowserRouter, Routes, Route } from "react-router-dom";
import ChallengeDay from "./pages/ChallengeDay";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/day/12" element={<ChallengeDay />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;