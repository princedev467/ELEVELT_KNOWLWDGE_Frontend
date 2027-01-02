import React, { useContext } from 'react';
import { ThemeContext } from '../../context/theme.context';
import { NavLink } from 'react-router-dom';
import logo from '../../../public/assets/images/logo.svg';
import '@fortawesome/fontawesome-free/css/all.min.css';

function Footer(props) {
  const themeData = useContext(ThemeContext);
  console.log(themeData);

  let isDark = themeData.theme === 'light'

  return (
    <footer className="pt-5">
      <div className="container">
        <div className="row g-4">
          <div className="col-lg-3">
            <NavLink className="me-0" to="/">
              <img className="light-mode-item h-40px" src={logo} alt="logo" />
              <img className="dark-mode-item h-40px" src="assets/images/logo-light.svg" alt="logo" />
            </NavLink>
            <p className="my-3">Eduport education theme, built specifically for the education centers which is dedicated to teaching and involve learners.</p>
          </div>
          <div className="col-lg-6">
            <div className="row g-4">
              <div className="col-6 col-md-4">
                <h5 className={`${isDark ? 'text-white' : ''} mb-2 mb-md-4`}>Company</h5>
                <ul className="nav flex-column">
                  <li className="nav-item"><NavLink className={`${isDark ? 'text-white' : ''} nav-link `} to="/about">About us</NavLink></li>
                  <li className="nav-item"><NavLink className={`${isDark ? 'text-white' : ''} nav-link `} to="/Contact_us">Contact us</NavLink></li>
                  <li className="nav-item"><NavLink className={`${isDark ? 'text-white' : ''} nav-link `} to="/Blog_Grid">News and Blogs</NavLink></li>
                </ul>
              </div>
              <div className={"col-6 col-md-4"}>
                <h5 className={`${isDark ? 'text-white' : ''} mb-2 mb-md-4`}>Community</h5>
                <ul className="nav flex-column">
                  <li className="nav-item"><NavLink className={`${isDark ? 'text-white' : ''} nav-link`} to="/Faq">Faq</NavLink></li>
                </ul>
              </div>
              <div className="col-6 col-md-4">
                <h5 className={`${isDark ? 'text-white' : ''} mb-2 mb-md-4`}>Teaching</h5>
                <ul className="nav flex-column">
                  <li className="nav-item"><NavLink className={`${isDark ? 'text-white' : ''} nav-link`} to="/Become_Instructor">Become a teacher</NavLink></li>
                </ul>
              </div>
            </div>
          </div>
          <div className="col-lg-3">
            <h5 className={`${isDark ? 'text-white' : ''} mb-2 mb-md-4`}>Contact</h5>
            <p className="mb-2">
              Toll free:<span className={`${isDark ? 'text-white' : ''} h6 fw-light ms-2`}>+1234 568 963</span>
              <span className="d-block small">(9:AM to 8:PM IST)</span>
            </p>
            <p className="mb-0">Email:<span className={`${isDark ? 'text-white' : ''} h6 fw-light ms-2 `}>example@gmail.com</span></p>
          </div>
        </div>
        <hr className={`${isDark ? 'text-white' : ''} mt-4 mb-0`} />
        <div className="py-3">
          <div className="container px-0">
            <div className={`${isDark ? 'text-white' : ''} d-md-flex justify-content-between align-items-center py-3 text-center text-md-left`}>
              <div className={`${isDark ? 'text-white' : ''}   d-md-flex text-primary-hover`}> Copyrights <span className={`${isDark ? 'text-white' : ''} text-body `}>©2021 Eduport</span>. All rights reserved. </div>
            </div>
          </div>
        </div>
      </div>
    </footer>

  );
}

export default Footer;