# AI Document Q&A Assistant

AI Document Q&A Assistant is a full-stack JavaScript application that allows users to upload PDF or TXT documents and ask contextual questions about their content using AI.

The application extracts document text, splits content into manageable chunks, and uses OpenAI's language model to generate intelligent answers based only on the uploaded document context.

## Features

- Upload PDF and TXT documents
- Automatic document text extraction
- Intelligent text chunking
- AI-powered contextual Q&A
- REST API backend with Express.js
- Interactive frontend UI
- Modular project architecture
- OpenAI API integration

## Tech Stack

### Frontend
- HTML
- CSS
- JavaScript

### Backend
- Node.js
- Express.js
- Multer
- pdf-parse
- OpenAI SDK

## Architecture

Frontend → Express API → Document Parser → Chunk Processor → OpenAI LLM → Response