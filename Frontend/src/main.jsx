import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { Provider } from "react-redux";
import App from "./App";
import { store } from "./app/store";
import { config } from "../config";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Provider store={store}>
      <GoogleOAuthProvider clientId={config.GOOGLE_CLIENT_ID}>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </GoogleOAuthProvider>
    </Provider>
  </React.StrictMode>
);

// import React from "react";
// import ReactDOM from "react-dom/client";
// import { BrowserRouter } from "react-router-dom";
// import { Provider } from "react-redux";
// import { HelmetProvider } from "react-helmet-async";
// import { Toaster } from "sonner";

// import App from "./App";
// import { store } from "./app/store";

// import "./index.css";

// ReactDOM.createRoot(document.getElementById("root")).render(
//   <React.StrictMode>
//     <HelmetProvider>
//       <Provider store={store}>
//         <BrowserRouter>
//           <App />
//           <Toaster
//             richColors
//             position="top-right"
//             closeButton
//           />
//         </BrowserRouter>
//       </Provider>
//     </HelmetProvider>
//   </React.StrictMode>
// );



// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import { Provider } from 'react-redux'
// import App from './App.jsx'
// import { store } from './app/store.js'
// import './index.css'

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <Provider store={store}>
//       <App />
//     </Provider>
//   </StrictMode>
// )
