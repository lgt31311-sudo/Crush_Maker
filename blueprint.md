# AI Chat Application Blueprint

## Overview

This document outlines the plan for creating a simple web application that allows a user to interact with an AI model through a chat interface. The application will be built with HTML, CSS, and JavaScript, following modern web standards.

## Project Outline

### Design and Features

*   **UI:** A clean, modern chat interface.
*   **Layout:** A responsive layout that works on both desktop and mobile devices.
*   **Components:**
    *   A message display area to show the conversation history.
    *   A text input field for the user to type their message.
    *   A "Send" button to submit the message.
*   **Styling:**
    *   **Colors:** A simple and clean color palette.
    *   **Fonts:** Readable and modern typography.
    *   **Spacing:** Balanced and generous spacing for a good user experience.

### Functionality

*   The user can type a message and send it.
*   The user's message appears in the chat history.
*   The application makes a request to a local server, which then securely calls the Claude API.
*   The AI's response is displayed in the chat window.

## Current Task: Integrate Claude AI

This plan outlines the steps to integrate the Claude API securely using a Node.js backend proxy.

1.  **Update `blueprint.md`:** Reflect the choice of Claude and the plan to use a Node.js server for secure API calls.
2.  **Create `package.json`:** Set up a Node.js project to manage dependencies for the server.
3.  **Create `server.js`:** Build a simple Express.js server to handle requests from the chat interface, call the Claude API, and send back the response.
4.  **Create `.gitignore`:** Ensure that sensitive files like `.env` and `node_modules` are not tracked by version control.
5.  **Create `.env` file:** Create a file to securely store the Anthropic API key.
6.  **Install Dependencies:** Run `npm install` to download the required Node.js packages.
7.  **Update `main.js`:** Modify the frontend JavaScript to send messages to the local server instead of simulating responses.
8.  **Provide Instructions:** Instruct the user on how to obtain and set their Anthropic API key.
