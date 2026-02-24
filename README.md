# TalkFlow: Live Audio Translator & Smart Replies

TalkFlow is a real-time audio translation tool designed to assist anyone communicating online. By capturing live speech, it provides instant translations and suggests contextually relevant replies in the speaker's language, making it ideal for international chats, meetings, or customer support.

---

## 🛠 Features

- **Live Voice Translation**: Real-time transcription and translation between Finnish and English.
- **Smart Reply Suggestions**: Automatically generates possible responses based on what was said.
- **Bi-directional Support**: Toggle easily between Finnish to English and English to Finnish.
- **Clipboard Integration**: Click any suggestion to copy it instantly for use in your chat app.
- **Modern Interface**: A clean, accessible, and responsive design.

---

## 📥 How to Download

### Option 1: Using Git (Recommended)
1. Open your terminal or command prompt.
2. Clone the repository to your local machine:
   ```bash
   git clone https://github.com/YOUR_USERNAME/talkflow-translator.git
   ```
3. Navigate into the folder:
   ```bash
   cd talkflow-translator
   ```

### Option 2: Manual Download
1. Go to the project page on GitHub.
2. Click the green **"Code"** button.
3. Select **"Download ZIP"**.
4. Extract the ZIP file to a folder on your computer.

---

## 🚀 How to Use

### Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed on your system.

### 1. Installation
Install the necessary project dependencies:
```bash
npm install
```

### 2. Running the App
Start the local development server:
```bash
npm run dev
```

### 3. Using the Interface
1. Once the app starts, open the URL (usually `http://localhost:5173`) in your browser.
2. **Select Languages**: Use the ⇄ button to choose your input and output languages (Finnish ⇄ English).
3. **Start Listening**: Click the **"Start Recording"** button and grant microphone permissions if prompted.
4. **Speak**: Talk naturally; you will see your words transcribed and translated in real-time.
5. **Reply**: Look at the **"Suggested Replies"** section. Click a suggestion to copy it, then paste it into your conversation.

---

## 🛡 Security & Privacy
TalkFlow uses the browser's native Web Speech API for transcription. Audio is processed for the purpose of translation and is not stored or recorded by the application.

## 📝 License
This project is licensed under the MIT License.
