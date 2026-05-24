import "./TranslateCard.css";

import { useEffect, useState } from "react";

import {
  FaVolumeUp,
  FaCopy,
  FaExchangeAlt,
} from "react-icons/fa";

const SUPPORTED_LANGUAGES = [
  { value: "af", label: "Afrikaans" },
  { value: "sq", label: "Albanian" },
  { value: "am", label: "Amharic" },
  { value: "ar", label: "Arabic" },
  { value: "hy", label: "Armenian" },
  { value: "az", label: "Azerbaijani" },
  { value: "eu", label: "Basque" },
  { value: "be", label: "Belarusian" },
  { value: "bn", label: "Bengali" },
  { value: "bs", label: "Bosnian" },
  { value: "bg", label: "Bulgarian" },
  { value: "ca", label: "Catalan" },
  { value: "ceb", label: "Cebuano" },
  { value: "zh", label: "Chinese (Simplified)" },
  { value: "zh-CN", label: "Chinese (China)" },
  { value: "zh-TW", label: "Chinese (Taiwan)" },
  { value: "hr", label: "Croatian" },
  { value: "cs", label: "Czech" },
  { value: "da", label: "Danish" },
  { value: "nl", label: "Dutch" },
  { value: "en", label: "English" },
  { value: "et", label: "Estonian" },
  { value: "fi", label: "Finnish" },
  { value: "fr", label: "French" },
  { value: "gl", label: "Galician" },
  { value: "ka", label: "Georgian" },
  { value: "de", label: "German" },
  { value: "el", label: "Greek" },
  { value: "gu", label: "Gujarati" },
  { value: "ht", label: "Haitian Creole" },
  { value: "he", label: "Hebrew" },
  { value: "hi", label: "Hindi" },
  { value: "hu", label: "Hungarian" },
  { value: "is", label: "Icelandic" },
  { value: "id", label: "Indonesian" },
  { value: "ga", label: "Irish" },
  { value: "it", label: "Italian" },
  { value: "ja", label: "Japanese" },
  { value: "kn", label: "Kannada" },
  { value: "kk", label: "Kazakh" },
  { value: "km", label: "Khmer" },
  { value: "ko", label: "Korean" },
  { value: "lo", label: "Lao" },
  { value: "lv", label: "Latvian" },
  { value: "lt", label: "Lithuanian" },
  { value: "mk", label: "Macedonian" },
  { value: "ms", label: "Malay" },
  { value: "ml", label: "Malayalam" },
  { value: "mt", label: "Maltese" },
  { value: "mr", label: "Marathi" },
  { value: "mn", label: "Mongolian" },
  { value: "no", label: "Norwegian" },
  { value: "fa", label: "Persian" },
  { value: "pl", label: "Polish" },
  { value: "pt", label: "Portuguese" },
  { value: "pt-BR", label: "Portuguese (Brazil)" },
  { value: "pt-PT", label: "Portuguese (Portugal)" },
  { value: "pa", label: "Punjabi" },
  { value: "ro", label: "Romanian" },
  { value: "ru", label: "Russian" },
  { value: "sr", label: "Serbian" },
  { value: "sk", label: "Slovak" },
  { value: "sl", label: "Slovenian" },
  { value: "so", label: "Somali" },
  { value: "es", label: "Spanish" },
  { value: "sw", label: "Swahili" },
  { value: "sv", label: "Swedish" },
  { value: "tl", label: "Tagalog" },
  { value: "ta", label: "Tamil" },
  { value: "te", label: "Telugu" },
  { value: "th", label: "Thai" },
  { value: "tr", label: "Turkish" },
  { value: "uk", label: "Ukrainian" },
  { value: "ur", label: "Urdu" },
  { value: "uz", label: "Uzbek" },
  { value: "vi", label: "Vietnamese" },
  { value: "cy", label: "Welsh" },
  { value: "yi", label: "Yiddish" },
  { value: "yo", label: "Yoruba" },
  { value: "zu", label: "Zulu" },
];

function TranslateCard() {
  const [text, setText] = useState("Hello, how are you?");
  const [translated, setTranslated] = useState("");

  const [fromLang, setFromLang] = useState("en");
  const [toLang, setToLang] = useState("fr");

  useEffect(() => {
    translateText();
  }, []);

  const translateText = async () => {
    try {
      const sourceLang = fromLang === "auto" ? "auto" : fromLang;

      const response = await fetch(
        `https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=${sourceLang}&tl=${toLang}&q=${encodeURIComponent(text)}`
      );

      const data = await response.json();

      const translatedResult = data?.[0]?.map((item) => item?.[0]).join("") || "";

      setTranslated(translatedResult);
    } catch (error) {
      console.log(error);
    }
  };

  const switchLanguages = () => {
    setFromLang(toLang);
    setToLang(fromLang);

    setText(translated);
    setTranslated(text);
  };

  const speak = (content, lang) => {
    const speech = new SpeechSynthesisUtterance(content);

    speech.lang = lang === "auto" ? "en" : lang;

    speechSynthesis.speak(speech);
  };

  const copyText = async (content) => {
    await navigator.clipboard.writeText(content);

    alert("Copied!");
  };

  return (
    <div className="card">
      <div className="top-bar">
        <select
          value={fromLang}
          onChange={(e) => setFromLang(e.target.value)}
        >
          <option value="auto">Detect Language</option>
          {SUPPORTED_LANGUAGES.map((language) => (
            <option key={language.value} value={language.value}>
              {language.label}
            </option>
          ))}
        </select>

        <button className="switch-btn" onClick={switchLanguages}>
          <FaExchangeAlt />
        </button>

        <select
          value={toLang}
          onChange={(e) => setToLang(e.target.value)}
        >
          {SUPPORTED_LANGUAGES.map((language) => (
            <option key={language.value} value={language.value}>
              {language.label}
            </option>
          ))}
        </select>
      </div>

      <div className="content">
        <textarea
          maxLength={500}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Enter text..."
        />

        <div className="translated-box">
          {translated}
        </div>
      </div>

      <div className="actions">
        <div className="left-actions">
          <button onClick={() => speak(text, fromLang)}>
            <FaVolumeUp />
          </button>

          <button onClick={() => copyText(text)}>
            <FaCopy />
          </button>
        </div>

        <button className="translate-btn" onClick={translateText}>
          Translate
        </button>

        <div className="left-actions">
          <button onClick={() => speak(translated, toLang)}>
            <FaVolumeUp />
          </button>

          <button onClick={() => copyText(translated)}>
            <FaCopy />
          </button>
        </div>
      </div>

      <div className="count">
        {text.length}/500
      </div>
    </div>
  );
}

export default TranslateCard;