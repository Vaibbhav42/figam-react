import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import First from "./Pages/First";
import Second from "./Pages/Second";
import Third from "./Pages/Third";

function App() {
  const [theme, setTheme] = useState("light");

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<First theme={theme} onThemeChange={setTheme} />} />
        <Route path="/Second" element={<Second theme={theme} onThemeChange={setTheme} />} />
        <Route path="/Third" element={<Third theme={theme} onThemeChange={setTheme} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;