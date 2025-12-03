# ⚡ InsightStream: Scalable Real-time AI Sentiment Analysis

![Project Status](https://img.shields.io/badge/Status-Active-success)
![Docker](https://img.shields.io/badge/Docker-Enabled-blue)
![Golang](https://img.shields.io/badge/Backend-Golang-cyan)
![Python](https://img.shields.io/badge/AI-Python-yellow)
![Next.js](https://img.shields.io/badge/Frontend-Next.js-black)

## 📖 Overview

**InsightStream** is a microservices-based architecture designed for high-throughput sentiment analysis. It leverages the speed of **Golang** for the API Gateway and the extensive AI ecosystem of **Python** for intelligent processing.

The system is designed to handle concurrent user requests efficiently, routing them through a high-performance gateway before processing them with **Google's Gemini 1.5 Flash** model for real-time sentiment classification and summarization.

---

## 🏗 Architecture

The system follows a decoupled microservices pattern, orchestrated via Docker Compose:

```mermaid
graph LR
    User[Client / Browser] -- HTTP JSON --> Frontend[Next.js Dashboard]
    Frontend -- REST API --> Gateway[Golang API Gateway]
    Gateway -- Internal Network --> AI[Python AI Service]
    AI -- API Call --> Gemini[Google Gemini API]
```
