import React from "react";
import { useSearchParams } from "react-router-dom";


const Resources = () => {
  const [params] = useSearchParams();
  const title = params.get("title") || "your career";

  return (
    <div className="resources-page">
      <h1>Learning Resources for {title}</h1>

      <div className="resources-container">

        <div className="resource-card">
          <h3>
            📘 SEO Guide
            <span className="badge">Article</span>
          </h3>
          <p>Learn search engine optimization basics and ranking strategies.</p>
          <a
            href="https://moz.com/beginners-guide-to-seo"
            target="_blank"
            rel="noopener noreferrer"
            className="resource-link"
          >
            Open Resource →
          </a>
        </div>

        <div className="resource-card">
          <h3>
            ✍️ Writing Tips
            <span className="badge">Article</span>
          </h3>
          <p>Improve writing clarity, tone and structure for professional content.</p>
          <a
            href="https://blog.hubspot.com/marketing/writing-tips"
            target="_blank"
            rel="noopener noreferrer"
            className="resource-link"
          >
            Open Resource →
          </a>
        </div>

        <div className="resource-card">
          <h3>
            🎥 Portfolio Building
            <span className="badge video">Video</span>
          </h3>
          <p>Step-by-step guide to creating an impressive writing portfolio.</p>
          <a
            href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
            target="_blank"
            rel="noopener noreferrer"
            className="resource-link"
          >
            Watch Video →
          </a>
        </div>

      </div>
    </div>
  );
};

export default Resources;