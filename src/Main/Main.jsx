import { useContext } from "react";
import { TranslationContext } from "../Provider/TranslationContext";
import "./Main.css";

function Main() {
  const translatedText = useContext(TranslationContext);
  return (
    <div>
      <h1>{translatedText.title}</h1>
      <p>{translatedText.description}</p>
    </div>
  );
}

export default Main;
