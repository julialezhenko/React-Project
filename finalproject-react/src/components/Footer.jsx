import { useCart } from "../context/CartContext.jsx";
import logoBlack from "../assets/img/logoBlack.png";
import telegram from "../assets/img/telegram.svg";
import instagram from "../assets/img/instagram.png";
import viber from "../assets/img/viber.png";
import phone from "../assets/img/phone.svg";
import email from "../assets/img/email.svg";

export default function Footer() {
  const { openCart } = useCart();

  return (
    <footer>
      <div className="footer-main">
        <div className="footer-info">
          <div className="logo-black">
            <img src={logoBlack} alt="logoBlack" />
          </div>

          <div className="info-us">
            <p>Інформація</p>
            <ul>
              <li className="my-order-footer" onClick={openCart}>
                мій кабінет
              </li>
              <li>доставка та оплата</li>
              <li>обмін та повернення</li>
              <li>питання та відповіді</li>
            </ul>
          </div>

          <div className="contact-us">
            <p>зв`язатися з нами</p>
            <ul>
              <li className="info-contact">
                <img src={telegram} alt="telegram" />
                <a href="https://t.me/loginuser" target="_blank" rel="noreferrer">
                  telegram
                </a>
              </li>
              <li className="info-contact">
                <img src={instagram} alt="instagram" />
                <a
                  href="https://www.instagram.com/login/"
                  target="_blank"
                  rel="noreferrer"
                >
                  Instagram
                </a>
              </li>
              <li className="info-contact">
                <img src={viber} alt="viber" />
                <a href="https://www.viber.com/" target="_blank" rel="noreferrer">
                  Viber
                </a>
              </li>
              <li className="info-contact">
                <img src={phone} alt="phone" />
                <a href="tel:+380440000000">+380440000000</a>
              </li>
              <li className="info-contact">
                <img src={email} alt="email" />
                <a href="mailto:shop@example.com"> shop@example.com</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}
