import React from 'react'
import { Link } from 'react-router-dom'
import image from '../assets/images/not-found.svg'
import Wrapper from '../assets/wrappers/ErrorPage'
const Error = () => {
  return (
    <Wrapper>
      <div>
        <img src={image} alt="not found" className="img error-img" />
        <h3>Ohh! Page not found</h3>
        <p>We can't seem to find the page you're looking for</p>
        <Link to="/Dashboard">Back Home</Link>
      </div>
    </Wrapper>
  );
}

export default Error

