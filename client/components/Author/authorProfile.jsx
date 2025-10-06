import React from 'react'
import './authorprofile.css'
import { NavLink,Outlet } from 'react-router-dom';
function authorProfile() {
  return (
    <div className="author-profile">
      <ul className="d-flex justify-content-around list-unstyled fs-3">
        <li className="nav-item  article">
          <NavLink to='articles' className="nav-link">Articles</NavLink>
        </li>
        <li className="nav-item articleid">
          <NavLink to='postarticle' className="nav-link">Add new Article</NavLink>
        </li>
      </ul>
      <div className="mt-5">
        <Outlet />
      </div>
    </div>
  );
}

export default authorProfile