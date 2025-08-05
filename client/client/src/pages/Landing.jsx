  import React from "react";
  import Wrapper from "../assets/wrappers/LandingPage";
  import main from "../assets/images/main.svg";
import { Link } from "react-router-dom";
import { Logo } from "../components";


  const Landing = () => (
    <Wrapper>
      <nav>
       <Logo></Logo>
      </nav>
      <div className="container page">
        <div className="info">
          <h1>
            Job <span>Tracking</span> App
          </h1>
          <p>
            I'm baby tousled umami, activated charcuterie tacos. 3 wolf moon
            brunch, artisan plaid cornhole. 8-bit tousled activated charcuterie
            tacos, 90's brunch plaid cornhole.
          </p>
          <Link to="/register" className="btn register-link">Register</Link>
          <Link to="/login" className="btn">Login/Demo user</Link>
        </div>
        <img src={main} className="img 
        main-img"></img>
      </div>
    </Wrapper>
  );

  export default Landing;
