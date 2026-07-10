import React from 'react'

import { useContext, useState, useEffect } from "react";
import { ThemeContext } from "../context/ThemeContext";

import "prismjs/themes/prism-tomorrow.css"
import Editor from "react-simple-code-editor"

console.log(Editor);


import prism from "prismjs"
import Markdown from "react-markdown"
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from 'axios'
// import './App.css'
// import '/src/index.css'

const LR = () => {

  
const { theme, toggleTheme } = useContext(ThemeContext);

    const [ count, setCount ] = useState(0)
    const [ code, setCode ] = useState(` function sum() {
  return 1 + 1
}`)

  const [ review, setReview ] = useState(``)

  useEffect(() => {
    prism.highlightAll()
  }, [])

async function reviewCode() {
  try {
    const response = await axios.post(
      "https://ai-powered-code-reviewer-bo9j.onrender.com/ai/get-review",
      { code }
    );

    setReview(response.data.review);

  } catch (error) {
  console.log("Response Data:", error.response?.data);

  if (error.response) {
    setReview(
      error.response.data.message ||
      error.response.data.error ||
      "Unknown Error"
    );
  } else {
    setReview("❌ Unable to connect to the server.");
  }
}
}
  return (
    
        <main>
        <div className="left">
          <div className="code">
            <Editor
              value={code}
              onValueChange={code => setCode(code)}
              highlight={code => prism.highlight(code, prism.languages.javascript, "javascript")}
              padding={10}
              style={{
                fontFamily: '"Fira code", "Fira Mono", monospace',
                fontSize: 16,
                border: "1px solid #ddd",
                borderRadius: "5px",
                height: "100%",
                width: "100%"
              }}
            />
          </div>
          <div
            onClick={reviewCode}
            className="review  text-black dark:text-white">✨ Review Code</div>
        </div>
    <div className="right">
      {review}
      </div>
      </main>
    
  )
}

export default LR
