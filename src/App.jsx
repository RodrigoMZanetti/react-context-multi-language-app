import "./App.css";
import { useState } from "react";
import { languages, TranslationContext } from "./Provider/TranslationContext";
import Main from "./Main/Main.jsx";
import LanguageSwitcher from "./LanguageSwitcher/LanguageSwitcher.jsx";

function App() {
  const [lang, setLang] = useState("en");

  return (
    <div className="app" >
      <TranslationContext.Provider value={languages[lang]}>
        <Main />
        <LanguageSwitcher setLang={setLang} />
      </TranslationContext.Provider>
    </div>
  );
}

export default App;
