import "./LanguageSwitcher.css";

function LanguageSwitcher({ setLang }) {
  return (
    <div className="buttons">
      <button className="buttons__choice" onClick={() => setLang("en")}>
        English
      </button>

      <button className="buttons__choice" onClick={() => setLang("esp")}>
        Spanish
      </button>

      <button className="buttons__choice" onClick={() => setLang("por")}>
        Portuguese
      </button>

      <button className="buttons__choice" onClick={() => setLang("ita")}>
        Italian
      </button>

      <button className="buttons__choice" onClick={() => setLang("ger")}>
        German
      </button>

      <button className="buttons__choice" onClick={() => setLang("fra")}>
        French
      </button>
    </div>
  );
}
export default LanguageSwitcher;
