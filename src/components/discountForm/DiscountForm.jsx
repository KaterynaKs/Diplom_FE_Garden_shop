import React, { useState, useEffect } from 'react';
import './DiscountForm.scss';
import discount from '../../assets/images/discount.svg';

const DiscountForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const today = new Date().toDateString();
    const lastVisit = localStorage.getItem('discountVisit');

    if (lastVisit !== today) {
      localStorage.removeItem('discountName');
      localStorage.removeItem('discountPhone');
      localStorage.removeItem('discountEmail');
      localStorage.removeItem('discountSubmitted');
      localStorage.setItem('discountVisit', today);
    }

    const storedName = localStorage.getItem('discountName') || '';
    const storedPhone = localStorage.getItem('discountPhone') || '';
    const storedEmail = localStorage.getItem('discountEmail') || '';
    const wasSubmitted = localStorage.getItem('discountSubmitted') === 'true';

    setName(storedName);
    setPhone(storedPhone);
    setEmail(storedEmail);
    setSubmitted(wasSubmitted);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    localStorage.setItem('discountName', name);
    localStorage.setItem('discountPhone', phone);
    localStorage.setItem('discountEmail', email);
    localStorage.setItem('discountSubmitted', 'true');

    setSubmitted(true);
  };

  return (
    <section className='discount'>
      <div className="discount-form">
        <div className="discount-form__content-wrapper">
          <div className="discount-form__content">
            <h2 className="discount-form__title">5% off on the first order</h2>

            <div className="discount-form__grid">
              <div className="discount-form__image-wrapper">
                <img
                  className="discount-form__image"
                  src={discount}
                  alt="discount"
                />
              </div>

              <form className="discount-form__form" onSubmit={handleSubmit}>
                <input
                  className="discount-form__input"
                  type="text"
                  placeholder="Name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
                <input
                  className="discount-form__input"
                  type="tel"
                  placeholder="Phone number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
                <input
                  className="discount-form__input"
                  type="email"
                  placeholder="Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button
                  type="submit"
                  className={`discount-form__button ${submitted ? 'discount-form__button--submitted' : ''
                    }`}
                  disabled={submitted}
                >
                  {submitted ? 'Request submitted' : 'Get a discount'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
};

export default DiscountForm;