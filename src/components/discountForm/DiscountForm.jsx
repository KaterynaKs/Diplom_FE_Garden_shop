import React, { useState, useEffect } from 'react';
import './DiscountForm.scss';
import discount from '../../assets/images/discount.svg';

const DiscountForm = () => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
  const isSubmitted = localStorage.getItem('discountSubmitted') === 'true';
  setSubmitted(isSubmitted);
}, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Сохраняем
  localStorage.setItem('discountSubmitted', 'true');
  localStorage.setItem('discountEligible', 'true');

  localStorage.setItem('discountName', name);
  localStorage.setItem('discountPhone', phone);
  localStorage.setItem('discountEmail', email);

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
                  className={`discount-form__button-input ${submitted ? 'discount-form__button-input--submitted' : ''}`}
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
  );
};

export default DiscountForm;