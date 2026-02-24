import { useState, useEffect, useRef } from 'react';
import './App.css';

// Type definition for Web Speech API
interface SpeechRecognition extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: (event: any) => void;
  onerror: (event: any) => void;
  onend: () => void;
}

const App = () => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [sourceLang, setSourceLang] = useState('fi-FI');
  const [targetLang, setTargetLang] = useState('en-GB');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  const recognitionRef = useRef<SpeechRecognition | null>(null);

  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (SpeechRecognition) {
      recognitionRef.current = new SpeechRecognition();
      recognitionRef.current!.continuous = true;
      recognitionRef.current!.interimResults = true;

      recognitionRef.current!.onresult = (event: any) => {
        let interimTranscript = '';
        let finalTranscript = '';

        for (let i = event.resultIndex; i < event.results.length; ++i) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          } else {
            interimTranscript += event.results[i][0].transcript;
          }
        }

        const currentTranscript = finalTranscript || interimTranscript;
        if (currentTranscript) {
          setTranscript(currentTranscript);
          if (finalTranscript) {
            translateText(finalTranscript);
          }
        }
      };

      recognitionRef.current!.onerror = (event: any) => {
        console.error('Speech recognition error', event.error);
        setIsListening(false);
      };

      recognitionRef.current!.onend = () => {
        if (isListening) {
          recognitionRef.current?.start();
        }
      };
    }
  }, [isListening, sourceLang]);

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    } else {
      setTranscript('');
      setTranslatedText('');
      setSuggestions([]);
      recognitionRef.current!.lang = sourceLang;
      recognitionRef.current?.start();
      setIsListening(true);
    }
  };

  const translateText = async (text: string) => {
    if (!text) return;
    setIsLoading(true);
    try {
      const langPair = sourceLang.split('-')[0] + '|' + targetLang.split('-')[0];
      const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`);
      const data = await response.json();
      const translation = data.responseData.translatedText;
      setTranslatedText(translation);
      generateSuggestions(translation, sourceLang);
    } catch (error) {
      console.error('Translation error:', error);
      setTranslatedText('Error in translation. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const generateSuggestions = (text: string, lang: string) => {
    const lowerText = text.toLowerCase();
    let newSuggestions: string[] = [];

    const isEnglish = lang.startsWith('en');

    // Simple context-based suggestion logic
    if (lowerText.includes('hello') || lowerText.includes('hei') || lowerText.includes('moi')) {
      newSuggestions = isEnglish 
        ? ['Hello! How can I help?', 'Hi there! Nice to meet you.', 'Hey! How are you doing?']
        : ['Hei! Kuinka voin auttaa?', 'Terve! Mukava tavata.', 'Moi! Mitä kuuluu?'];
    } else if (lowerText.includes('?') || lowerText.includes('mitä') || lowerText.includes('what')) {
      newSuggestions = isEnglish
        ? ['That is a great question.', 'Let me think about that.', 'I am not sure, can you explain?']
        : ['Se on hyvä kysymys.', 'Anna kun mietin hetken.', 'En ole varma, voitko selittää?'];
    } else if (lowerText.includes('thank') || lowerText.includes('kiitos')) {
      newSuggestions = isEnglish
        ? ['You are welcome!', 'No problem at all.', 'Anytime!']
        : ['Ole hyvä!', 'Ei kestä.', 'Milloin vain!'];
    } else {
      newSuggestions = isEnglish
        ? ['I understand.', 'Tell me more.', 'Interesting!']
        : ['Ymmärrän.', 'Kerro lisää.', 'Mielenkiintoista!'];
    }

    setSuggestions(newSuggestions);
  };

  const switchLanguages = () => {
    const oldSource = sourceLang;
    setSourceLang(targetLang);
    setTargetLang(oldSource);
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
    }
  };

  return (
    <div className="container">
      <header>
        <h1>TalkFlow</h1>
        <p>Live Audio Translation & Smart Replies</p>
      </header>

      <div className="translator-card">
        <div className="lang-controls">
          <div className={`lang-badge ${sourceLang === 'fi-FI' ? 'fi' : 'en'}`}>
            {sourceLang === 'fi-FI' ? 'Finnish' : 'English'}
          </div>
          <button className="switch-btn" onClick={switchLanguages} title="Switch Languages">
            ⇄
          </button>
          <div className={`lang-badge ${targetLang === 'en-GB' ? 'en' : 'fi'}`}>
            {targetLang === 'en-GB' ? 'English' : 'Finnish'}
          </div>
        </div>

        <div className="io-section">
          <div className="input-area">
            <label>Listening ({sourceLang.split('-')[0].toUpperCase()}):</label>
            <div className="text-display">
              {transcript || (isListening ? 'Listening...' : 'Press Start to speak')}
            </div>
          </div>

          <div className="output-area">
            <label>Translation ({targetLang.split('-')[0].toUpperCase()}):</label>
            <div className={`text-display translation ${isLoading ? 'loading' : ''}`}>
              {isLoading ? 'Translating...' : translatedText || 'Translation will appear here'}
            </div>
          </div>
        </div>

        <div className="suggestions-section">
          <h3>Suggested Replies:</h3>
          <div className="suggestions-grid">
            {suggestions.map((suggestion, index) => (
              <button 
                key={index} 
                className="suggestion-chip"
                onClick={() => {
                  navigator.clipboard.writeText(suggestion);
                  alert('Copied to clipboard!');
                }}
              >
                {suggestion}
              </button>
            ))}
            {suggestions.length === 0 && <p className="hint">Speak to see suggestions</p>}
          </div>
        </div>

        <button 
          className={`mic-btn ${isListening ? 'active' : ''}`} 
          onClick={toggleListening}
        >
          {isListening ? 'Stop Recording' : 'Start Recording'}
        </button>
      </div>
    </div>
  );
};

export default App;
