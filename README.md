# TalkFlow: Live Audio Translator & Smart Replies

TalkFlow is a modern, real-time audio translation application designed to bridge language barriers during online conversations. It captures live audio, translates it between Finnish and English, and provides context-aware reply suggestions in the speaker's language to facilitate seamless interaction.

![Status](https://img.shields.io/badge/Status-Prototype-blue)
![License](https://img.shields.io/badge/License-MIT-green)

## 🚀 Features

- **Real-time Transcription:** Utilizes the Web Speech API for low-latency voice-to-text.
- **Bi-directional Translation:** Seamlessly switch between **Finnish ⇄ English** and **English ⇄ Finnish**.
- **Smart Reply Engine:** Analyzes incoming speech to suggest professional and context-aware responses in the source language.
- **One-Tap Interaction:** Click any suggested reply to copy it instantly to your clipboard for quick messaging.
- **Modern UI/UX:** A clean, responsive interface built with a focus on accessibility and ease of use.

## 🛠️ Technical Stack

- **Frontend:** React 18, TypeScript, Vite
- **Styling:** Vanilla CSS (Custom Variable-based System)
- **APIs:** 
  - [Web Speech API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Speech_API) for Speech Recognition.
  - [MyMemory API](https://mymemory.translated.net/doc/spec.php) for Neural Machine Translation.

## 📦 Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/YOUR_USERNAME/translator-app.git
   cd translator-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   Open [http://localhost:5173](http://localhost:5173) in a supported browser (Chrome or Edge recommended).

## 📖 Usage

1. Select your desired language pair using the toggle button.
2. Click **"Start Recording"** and speak into your microphone.
3. View the live transcription and its translation in real-time.
4. Click on a **Suggested Reply** to copy a helpful response in the speaker's language.

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.

---
*Built with precision to help the world talk more fluently.*
