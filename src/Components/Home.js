import React, { useState } from "react";
import "../App.css";
import Book from "./Book";
import Book2 from "./Book2";
import Footer from "./Footer";
import Signup from "./Signup";
import Login from "./Login";
import Navbar from "./Navbar";


function Home() {
  const [showSignup, setShowSignup] = useState(false);
  const [showLogin, setShowLogin] = useState(false);

  const openSignup = () => {
    setShowLogin(false);
    setShowSignup(true);
  };

  const openLogin = () => {
    setShowSignup(false);
    setShowLogin(true);
  };

  const CloseModel = () => {
    setShowSignup(false);
    setShowLogin(false);
  };

  const isDimmed = showSignup || showLogin;

  return (
    <div className={`myhomepage ${isDimmed ? "dimmed" : ""}`}>
      <header className="myheader">
      
         <Navbar openLogin={openLogin} openSignup={openSignup}/>
      </header>

      <section className="mysearchbar">
        <form className="search-form" onSubmit={(e) => e.preventDefault()}>
          <h1 className="mylogo">AI Powered Book Discovery</h1>
          <input
            className="c1"
            type="search"
            placeholder="Keyword | Title | Author | ISBN | Publisher"
          />
          <button className="c2" type="submit">
            Search
          </button>
        </form>
      </section>

      <section className="myhero">
        <div className="mybanner">
          <h1>Start Searching!</h1>
          <p className="p1">Get AI Generated Summaries</p>
          <p className="p2">Mood Based Recommendations</p>
          <p>PDF Availability</p>
          <p>Get Audio Summaries</p>
        </div>
      </section>

      <section className="MyResults">
        <div className="NewRelease">
          <div><p>New Releases</p></div>
          <div><a href="/viewall">View All</a></div>
        </div>
        <div className="bookcard-block">
          <Book />
        </div>
      </section>

      <section className="MyResults">
        <div className="NewRelease">
          <div><p>Trending</p></div>
          <div><a href="/viewall">View All</a></div>
        </div>
        <div className="bookcard-block">
          <Book2 />
        </div>
      </section>

      <footer className="footerblock">
        <div className="myfooter">
          <Footer />
        </div>
      </footer>

      <Signup isOpen={showSignup} onClose={CloseModel} onSwitchToLogin={openLogin} />
      <Login isOpen={showLogin} onClose={CloseModel} onSwitchToSignup={openSignup} />
    </div>
  );
}

export default Home;
