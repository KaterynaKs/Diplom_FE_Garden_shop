import React from 'react';
import banner from '../../assets/images/banner.svg'
import './MainBanner.scss';
import { useNavigate } from 'react-router';

const MainBanner = () => {
    const navigate = useNavigate();

    return (
        <div className="main-banner">
            <div className='container'>
                <img src={banner} alt="banner" className="main-banner__image" />
                
                <div className="main-banner__bg">
                    <h1>
                        Amazing Discounts<br />
                        on Garden Products!
                    </h1>
                    <button className="main-banner__button"
                        onClick={() => navigate('/shoppingCart')}
                    >
                        Check out</button>
                </div>
            </div>
        </div>
    );
};

export default MainBanner;