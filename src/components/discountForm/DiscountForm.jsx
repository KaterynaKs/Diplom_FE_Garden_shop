import React, { useState, useEffect } from 'react';
import './discountForm.scss';
import discount from '../../assets/images/discount.svg';

const STORAGE_KEY = 'discount'; // единый ключ

const storage = {
  get() {
    try {         // читаем и парсим объект 
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch {          // или пустой объект
      return {};
    }
  },
  set(partial) {           // достаём текущее значение и мёрджим с новым
    const current = storage.get();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...current, ...partial }));
  },
  clear() {        // полностью очищаем   
    localStorage.removeItem(STORAGE_KEY);
  },
};

// --- Регэкспы и константы валидации ---
const NAME_REGEX = /^[A-Za-z]{3,}$/;           // только латиница, 3+ буквы
const PHONE_REGEX = /^\d{7,15}$/;                 // только цифры, 7–15 символов
const EMAIL_REGEX = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

// скидка ещё не активирована
const initialState = {
  name: '',
  phone: '',
  email: '',
  submitted: false,          // скидка уже активирована
  eligible: false,            // можно применять скидку
};

const DiscountForm = () => {
  const [form, setForm] = useState(initialState);       // в нём весь объект
  const [errors, setErrors] = useState({ name: '', phone: '', email: '' });

  useEffect(() => {           // читаем сохранённое значение (если есть)
    const saved = storage.get();
    if (Object.keys(saved).length) {         // обновляем 
      setForm(prev => ({ ...prev, ...saved }));
    }
  }, []);     // пустые зависимости (один раз)

  // --- Валидации отдельных полей ---
  const validateName = (value) => {
    if (!NAME_REGEX.test(value)) {
      return 'Имя: минимум 3 символа, только кириллица, без цифр и знаков.';
    }
    return '';
  };

  const validatePhone = (value) => {
    if (!PHONE_REGEX.test(value)) {
      return 'Телефон: только цифры, минимум 7 символов.';
    }
    return '';
  };

  const validateEmail = (value) => {
    if (!EMAIL_REGEX.test(value)) {
      return 'Email: латиница, должен содержать "@" и домен (.com, .ru и т.п.).';
    }
    return '';
  };

  const runValidation = (field, value) => {
    switch (field) {
      case 'name':
        return validateName(value);
      case 'phone':
        return validatePhone(value);
      case 'email':
        return validateEmail(value);
      default:
        return '';
    }
  };

  // для всех инпутов
  const handleChange = (e) => {
    const { name, value } = e.target;      // достаём имя и его значение

    setForm(prev => ({ ...prev, [name]: value }));        // обновляет только нужное    
    setErrors(prev => ({ ...prev, [name]: runValidation(name, value) }));       // Валидируем на лету
  };

  const hasErrors = Object.values(errors).some(Boolean);
  const isEmptyRequired =
    !form.name.trim() || !form.phone.trim() || !form.email.trim();

  const handleSubmit = (e) => {
    e.preventDefault(); // блок перезагрузки

    // Пробегаемся финально по всем полям
    const nextErrors = {
      name: validateName(form.name),
      phone: validatePhone(form.phone),
      email: validateEmail(form.email),
    };
    setErrors(nextErrors);

    const anyErrors = Object.values(nextErrors).some(Boolean);    // проверка ошибок
    if (anyErrors) return;

    // активированая скидка 
    const next = {
      ...form,
      submitted: true,
      eligible: true,
    };
    setForm(next);      // обновляем стейт
    storage.set(next);  // и сохраняем одним объектом
  };

  const { submitted } = form;                  // достать флаг
  const usedMsg = 'Discount already used';         //скидка уже использована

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

              {/*если submitted === true, блокируем инпуты*/}
              <form className="discount-form__form" onSubmit={handleSubmit}>
               
                  <input
                    className={`discount-form__input ${errors.name ? 'discount-form__input--error' : ''}`}
                    type="text"
                    name="name"                                   // ключ стейта
                    placeholder="Name"
                    value={submitted ? usedMsg : form.name}        // меняем (если скидка уже использована)
                    onChange={handleChange}
                    disabled={submitted}                           // блок повторного ввода
                    required
                  />
                   {!submitted && errors.name && <span className="discount-form__error">{errors.name}</span>}               
                
                  <input
                    className={`discount-form__input ${errors.phone ? 'discount-form__input--error' : ''}`}
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    value={submitted ? usedMsg : form.phone}
                    onChange={handleChange}
                    disabled={submitted}
                    required
                  />
                  {!submitted && errors.phone && <span className="discount-form__error">{errors.phone}</span>}

                  <input
                    className="discount-form__input"
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={submitted ? usedMsg : form.email}
                    onChange={handleChange}
                    disabled={submitted}
                    required
                  />
                   {!submitted && errors.email && <span className="discount-form__error">{errors.email}</span>}

                <button
                  type="submit"
                  className={`discount-form__button-input ${submitted ? 'discount-form__button-input--submitted' : ''}`}
                  disabled={submitted || hasErrors || isEmptyRequired}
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