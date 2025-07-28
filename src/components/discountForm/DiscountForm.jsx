import React, { useState, useEffect } from 'react';
import './DiscountForm.add.scss';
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
const NAME_REGEX = /^[A-Z][a-z]{2,}$/;           // только латиница, 3+, с заглавной буквы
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
  const [submittedOnce, setSubmittedOnce] = useState(false);

  useEffect(() => {           // читаем сохранённое значение (если есть)
    const saved = storage.get();
    if (Object.keys(saved).length) {         // обновляем 
      setForm(prev => ({ ...prev, ...saved }));
    }
  }, []);     // пустые зависимости (один раз)

  // Валидации полей
  const validateName = (value) => {
    if (!NAME_REGEX.test(value)) {
      return 'Имя: с заглавной буквы, 3+ символов, латиница, без цифр и знаков.';
    }
    return '';
  };

  const validatePhone = (value) => {
    if (!PHONE_REGEX.test(value)) {
      return 'Телефон: только цифры, 7-15 символов.';
    }
    return '';
  };

  const validateEmail = (value) => {
    if (!EMAIL_REGEX.test(value)) {
      return 'Email: латиница, должен содержать "@" и домен (.com, .ru, ..).';
    }
    return '';
  };

  // для всех инпутов
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const hasErrors = Object.values(errors).some(Boolean);    //ошибка ввода
  const isEmptyRequired =
    !form.name.trim() || !form.phone.trim() || !form.email.trim();

  const handleSubmit = (e) => {
    e.preventDefault(); // блок перезагрузки
    setSubmittedOnce(true); // флаг, что кнопка нажата

    // пробегаемся финально по всем полям
    const nextErrors = {
      name: validateName(form.name),
      phone: validatePhone(form.phone),
      email: validateEmail(form.email),
    };
    setErrors(nextErrors);

    //const anyErrors = Object.values(nextErrors).some(Boolean);    // проверка ошибок
    if (Object.values(nextErrors).some(Boolean)) return;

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

 // localStorage.removeItem('discount');  //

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
              <form className="discount-form__form" onSubmit={handleSubmit} noValidate>

                {/* NAME */}
                <div
                  className={`field ${errors.name && submittedOnce ? 'field--error' : ''}`}
                  data-hint="Имя: минимум 3 символа, только латиница, без цифр и знаков."
                >
                  <input
                    className="discount-form__input"
                    type="text"
                    name="name"
                    placeholder="Name"
                    aria-label="Name"
                    value={submitted ? usedMsg : form.name}
                    onChange={handleChange}
                    disabled={submitted}
                    required
                    aria-invalid={submittedOnce && Boolean(errors.name)}
                  />
                </div>

                {/* PHONE */}
                <div
                  className={`field ${errors.phone && submittedOnce ? 'field--error' : ''}`}
                  data-hint="Телефон: только цифры, минимум 7 символов."
                >
                  <input
                    className="discount-form__input"
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    aria-label="Phone number"
                    value={submitted ? usedMsg : form.phone}
                    onChange={handleChange}
                    disabled={submitted}
                    required
                    aria-invalid={submittedOnce && Boolean(errors.phone)}
                  />
                </div>

                {/* EMAIL */}
                <div
                  className={`field ${errors.email && submittedOnce ? 'field--error' : ''}`}
                  data-hint='Email: латиница, должен содержать "@" и домен (.com, .ru и т.п.).'
                >
                  <input
                    className="discount-form__input"
                    type="email"
                    name="email"
                    placeholder="Email"
                    aria-label="Email"
                    value={submitted ? usedMsg : form.email}
                    onChange={handleChange}
                    disabled={submitted}
                    required
                    aria-invalid={submittedOnce && Boolean(errors.email)}
                  />
                </div>

                <button
                  type="submit"
                  className={`discount-form__button-input ${submitted ? 'discount-form__button-input--submitted' : ''}`}
                  aria-disabled={submitted || hasErrors || isEmptyRequired}
                  aria-label={submitted ? 'Request submitted' : 'Get a discount'}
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