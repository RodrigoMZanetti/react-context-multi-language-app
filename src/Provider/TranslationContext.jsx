import React from "react";

export const TranslationContext = React.createContext();

export const languages = {
  en: {
    title: "Hello World!",
    description: "This is a multi-language app",
  },
  esp: {
    title: "¡Hola Mundo!",
    description: "Esta es una aplicación multilingüe",
  },
  por: {
    title: "Olá Mundo!",
    description: "Este é um aplicativo multilíngue",
  },
  ita: {
    title: "Ciao Mondo!",
    description: "Questa è un'applicazione multilingue",
  },
  ger: {
    title: "Hallo Welt!",
    description: "Dies ist eine mehrsprachige Anwendung",
  },
  fra: {
    title: "Bonjour le monde!",
    description: "Ceci est une application multilingue",
  },
};
