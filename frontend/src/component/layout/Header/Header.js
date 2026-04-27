import AddShoppingCart from "@material-ui/icons/AddShoppingCart"
import Search from "@material-ui/icons/Search"
import PersonIcon from '@material-ui/icons/Person';

export default function Navbar(){
  return  (
    <header className="header">
      <nav className="nav">
        <a href="/" className="site-title">
          Lapsell
        </a>
        <ul>
          <li><a href="/" title="Home">Home</a></li>
          <li><a href="/products">Product</a></li>
          <li><a href="/Search" title="Search"><Search /></a></li>
          {/* <li><a href="/about">About</a></li> */}
          {/* <li><a href="/Contact-us">Contact-us</a></li> */}
          <li><a href="/Cart" title="Cart"><AddShoppingCart /></a></li>
          <li><a href="/Login" title="Login"><PersonIcon /></a></li>
        </ul>
      </nav>
    </header>
  )
}