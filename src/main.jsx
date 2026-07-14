import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import MyNovelsProvider from "./context/myNovelsContext";
import ReadingProvider from "./context/ReadingContext.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <MyNovelsProvider>
        <ReadingProvider>
          <App />
        </ReadingProvider>
      </MyNovelsProvider>
    </BrowserRouter>
  </StrictMode>,
);
