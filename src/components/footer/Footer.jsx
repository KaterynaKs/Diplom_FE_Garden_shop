import React from 'react';
import '../../assets/images/map.jpg'
import './footer.scss';
import InstagramIcon from '../../icons/InstagramIcon'
import WhatsappIcon from '../../icons/WhatsappIcon'

const Footer = () => {
  return (
    <footer className='footer'>
      <div className='footer__container container'>
        <h2>Contact</h2>
        <div className='footer__contact-wrap'>
          <div className='footer__contact-row'>
            <div className='footer__contact-item'>
              <div className='footer__contact-info box-content'>
                <h4>Phone</h4>
                <a className='footer__contact-link heading-contact' href='tel:+499999999999'>+49 999 999 99 99</a>
              </div>
            </div>
            <div className='footer__contact-item'>
              <div className='footer__contact-info footer__contact-info--socials box-content'>
                <h4>Socials</h4>
                <div className='footer__socials'>
                  <a className='footer__social-item' href='#' target='blank'>
                    <InstagramIcon />
                  </a>
                  <a className='footer__social-item' href='#' target='blank'>
                    <WhatsappIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className='footer__contact-row'>
            <div className='footer__contact-item'>
              <div className='footer__contact-info box-content'>
                <h4>Address</h4>
                <div className='heading-contact'>Linkstraße 2, 8 OG, 10 785, Berlin, Deutschland</div>
              </div>
            </div>
            <div className='footer__contact-item'>
              <div className='footer__contact-info box-content'>
                <h4>Working Hours</h4>
                <div className='heading-contact'>24 hours a day</div>
              </div>
            </div>
          </div>
        </div>
        <div className='footer__map'></div>
      </div>
    </footer>
  );
}

export default Footer;
