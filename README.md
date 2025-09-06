# LinkedIn Post Generator

A full-stack application that generates engaging LinkedIn posts using Google's Gemini AI.

## Features

- **AI-Powered Generation**: Uses Google Gemini 2.5 Flash for intelligent post creation
- **Customizable Options**: Control tone, audience, length, hashtags, and CTAs
- **Real-time Grounding**: Searches current information to enhance post relevance
- **Multi-step AI Workflow**: Draft → Critique → Improve for higher quality content
- **Modern React Frontend**: Beautiful, responsive UI with Tailwind CSS
- **Copy-to-Clipboard**: One-click copying for easy sharing

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```

3. Start the Flask server:
   ```bash
   python app.py
   ```

The backend will run on `http://localhost:5000`

### Frontend Setup

The frontend is already configured and running. It will automatically connect to the Python backend.

## Usage

1. Enter a topic for your LinkedIn post
2. Customize the tone, audience, length, and other options
3. Click "Generate Posts" to create AI-powered content
4. Copy your favorite post and share it on LinkedIn!

## API Endpoints

- `POST /api/generate-posts` - Generate LinkedIn posts
- `GET /health` - Health check

## Technology Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, Vite
- **Backend**: Python, Flask, Google Gemini AI
- **AI Features**: Multi-step generation, real-time grounding, content optimization