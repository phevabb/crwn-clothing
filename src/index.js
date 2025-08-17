import React from 'react';
import ReactDOM from 'react-dom/client';
import './pages/homepage/homepage.scss'
import './components/directory/directory.scss';
import './components/menu-items/menu-items.scss';
import './components/preview-items/collection-preview.styles.scss'
import './components/preview-items/collection-item.styles.scss'
import './components/header/header.scss'
import './components/sign-in/signin.scss'
import './components/sign-up/signup.scss'
import './components/form-input/form-input.scss'
import {Provider} from  'react-redux';
import  './App.css'
import {BrowserRouter} from "react-router-dom";

import App from "./App";
import Store from "./redux/store";



const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>

      <Provider store={Store}>



      <BrowserRouter>

          <App/>

      </BrowserRouter>

      </Provider>

  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))

