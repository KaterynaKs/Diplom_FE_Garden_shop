import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { clearCart } from "../../store/features/cartSlice";
import OrderModal from "../modal/OrderModal";

const CartOrderForm = ({ totalPrice }) => {
  const dispatch = useDispatch();

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [showModal, setShowModal] = useState(false);

  // Загружаем данные из localStorage при монтировании
  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("orderForm"));
    if (saved) {
      setName(saved.name || "");
      setPhone(saved.phone || "");
      setEmail(saved.email || "");
    }
  }, []);

  const handleOrderSubmit = (e) => {
    e.preventDefault();

    if (!name || !phone || !email) {
      alert("Пожалуйста, заполните все поля");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert("Введите корректный email");
      return;
    }

    // Сохраняем данные в localStorage
    const formData = { name, phone, email };
    localStorage.setItem("orderForm", JSON.stringify(formData));

    // Показываем модалку
    setShowModal(true);

    // Очищаем корзину и форму
    dispatch(clearCart());
    setName("");
    setPhone("");
    setEmail("");
  };

  return (
    <div className="basket_order box-content">
      <h3>Order details</h3>

      <div className="basket_total-wrap">
        <span>Total</span>
        <span className="basket_total h1">${totalPrice}</span>
      </div>

      <form
        className="basket_order-form order-form"
        onSubmit={handleOrderSubmit}
      >
        <input
          type="text"
          name="name"
          placeholder="Name"
          className="input-control"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            localStorage.setItem(
              "orderForm",
              JSON.stringify({
                ...JSON.parse(localStorage.getItem("orderForm") || "{}"),
                name: e.target.value,
              })
            );
          }}
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone number"
          className="input-control"
          value={phone}
          onChange={(e) => {
            setPhone(e.target.value);
            localStorage.setItem(
              "orderForm",
              JSON.stringify({
                ...JSON.parse(localStorage.getItem("orderForm") || "{}"),
                phone: e.target.value,
              })
            );
          }}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          className="input-control"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            localStorage.setItem(
              "orderForm",
              JSON.stringify({
                ...JSON.parse(localStorage.getItem("orderForm") || "{}"),
                email: e.target.value,
              })
            );
          }}
        />

        <button type="submit" className="primary-button">
          Order
        </button>
      </form>

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div
            className="modal-success"
            onClick={(e) => e.stopPropagation()} // чтобы клик внутри не закрывал
          >
            <button className="modal-close" onClick={() => setShowModal(false)}>
              ×
            </button>
            <h3>Congratulations!</h3>
            <p>Your order has been successfully placed on the website.</p>
            <p>A manager will contact you shortly to confirm your order.</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartOrderForm;
