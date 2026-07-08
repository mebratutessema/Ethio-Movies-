import React from 'react'
import './Header.css';
import Ethiomovies  from "../../assets/images/ethio-movies.png" 
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
const Header = () => {
  return (
    <>
      <div className='header-outer-container'>
        <div className='header-container'>
            <div className='heade-left'>
                <ul>
                    <li><img src={Ethiomovies} alt="Ethio Movies" width="120" /></li>
                    <li>Home</li>
                    <li>Tv Showes</li>
                    <li>Movieas</li>
                    <li>latest</li>
                    <li>My List</li>
                    <li>Browes by language</li>
                </ul>
            </div>
            <div className='heade-right'>
            <SearchIcon />
            <NotificationsIcon />
            <AccountCircleIcon />
            <ArrowDropDownIcon />

            </div>

        </div>

      </div>
    </>
  )
}

export default Header
