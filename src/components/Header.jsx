import logo from '../img/Frame85.png';
import cart from '../img/Frame217.svg';

export default function Header() {
  return (
    <header className='header'>
        <div className='container header_cont'>
            <div className='header_logo'>
                <img src={logo} alt="logo" />
            </div>
            <nav className='header_navigate'>
                <li>Репродукции</li>
                <li>Новинки</li>
                <li>О нас</li>
                <img src={cart} alt="cart" />
            </nav>
        </div>
    </header>
  )
}
