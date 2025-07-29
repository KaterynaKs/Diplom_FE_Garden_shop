import React from "react";
import "../../assets/images/map.jpg";
import "./Footer.scss";
import InstagramIcon from "../../icons/InstagramIcon";
import WhatsappIcon from "../../icons/WhatsappIcon";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <h2>Contact</h2>
        <div className="footer__contact-wrap">
          <div className="footer__contact-row">
            <div className="footer__contact-item">
              <div className="footer__contact-info box-content">
                <h4>Phone</h4>
                <a
                  className="footer__contact-link heading-contact"
                  href="tel:+499999999999"
                >
                  +49 999 999 99 99
                </a>
              </div>
            </div>
            <div className="footer__contact-item">
              <div className="footer__contact-info footer__contact-info--socials box-content">
                <h4>Socials</h4>
                <div className="footer__socials">
                  <a
                    className="footer__social-item"
                    href="https://www.instagram.com/startainstitute?igsh=d2RmejAwemlxdDFr"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <InstagramIcon />
                  </a>
                  <a className="footer__social-item" href="#" target="blank">
                    <WhatsappIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="footer__contact-row">
            <div className="footer__contact-item">
              <div className="footer__contact-info box-content">
                <h4>Address</h4>
                <div className="heading-contact">
                  Linkstraße 2, 8 OG, 10 785, Berlin, Deutschland
                </div>
              </div>
            </div>
            <div className="footer__contact-item">
              <div className="footer__contact-info box-content">
                <h4>Working Hours</h4>
                <div className="heading-contact">24 hours a day</div>
              </div>
            </div>
          </div>
        </div>
        <div className="footer__map">
          <div className="footer__map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2428.407803224493!2d13.372500411857642!3d52.50795857194138!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47a851c79bd3e5b9%3A0xa8e70cf61d617e76!2sLinkstra%C3%9Fe%202%2C%20Berlin!5e0!3m2!1sen!2sde!4v1753772046668!5m2!1sen!2sde"
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
