import {Link, withRouter} from 'react-router-dom'
import {AiFillHome} from 'react-icons/ai'
import {BsBriefcaseFill} from 'react-icons/bs'
import {BsBoxArrowRight} from 'react-icons/bs'
import Cookies from 'js-cookie'

import './index.css'

const Header = props => {
  const onClickLogout = () => {
    Cookies.remove('jwt_token')
    const {history} = props
    history.replace('/login')
  }
  return (
    <nav className="nav-header">
      <Link to="/">
        <img
          src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
          alt="website logo"
          className="website-header-logo"
        />
      </Link>
      <ul className="nav-menu">
        <Link to="/" className="nav-link">
          <li>Home</li>
        </Link>
        <Link to="/jobs" className="nav-link">
          <li>Jobs</li>
        </Link>
      </ul>
      <div className="nav-button">
        <button type="button" className="logout-button" onClick={onClickLogout}>
          Logout
        </button>
      </div>
      <div className="nav-menu-mobile">
        <ul className="nav-menu-list-mobile">
          <Link to="/">
            <li className="nav-menu-item-mobile">
              <AiFillHome size="20" />
            </li>
          </Link>
          <Link to="/jobs">
            <li className="nav-menu-item-mobile">
              <BsBriefcaseFill size="20" />
            </li>
          </Link>
        </ul>
        <div className="nav-mobile-button">
          <button
            type="button"
            className="logout-mobile-btn"
            onClick={onClickLogout}
          >
            <BsBoxArrowRight size="20" />
          </button>
        </div>
      </div>
    </nav>
  )
}
export default withRouter(Header)
