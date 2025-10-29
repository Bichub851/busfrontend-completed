import React from 'react';

function Header() {
  return (
    <nav className="navbar navbar-expand-lg bg-body-tertiary">
      <div className="container-fluid bg-primary">
        <a className="navbar-brand text-light fw-bold" href="#">
          BookYourBus
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 d-flex align-items-lg-center gap-lg-5 me-5">
            <li className="nav-item">
              <a className="nav-link active text-light" aria-current="page" href="#">
                HOME
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active text-light" href="Addbuses">
                ADD BUSES
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active text-light" href="#">
                BOOK BUSES
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link active text-light" href="#">
                CONTACT
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Header;
