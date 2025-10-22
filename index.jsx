import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import clsx from 'clsx';

import Home from './Pages/Home'
import About from './Pages/About'
import Header from '../Components/Header'
import Footer from '../Components/Footer'

/**
 * Challenge:
 * Bootstrap the VanLife project by creating the first 2 routes:
 * Home and About.
 * 
 * Also include the navbar that can link between the two routes.
 * For now, you'll either need to copy/paste the navbar code
 * to both Home and About pages, or you'll need to find a place
 * to put it where it can be shared between the two pages.
 * (Don't overthink this part - just do whatever is easiest for
 * you because we'll learn a better approach very soon)
 * 
 * Review challenge: do all the CSS yourself based on the design
 * linked in the slides.
 */

function App() {
  return (
    <BrowserRouter>
      <Header>
        <Link to="/" key="homepage" id="home" className={clsx("nav-title")}>#VANLIFE</Link>
        <Link to="/about" key="about" id="about" className={clsx("nav-entry", "selected")}>About</Link>
        <p key="vans" id="vans" className="nav-entry">Vans</p>
      </Header>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/about" element={<About />}/>
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

ReactDOM
  .createRoot(document.getElementById('root'))
  .render(<App />);