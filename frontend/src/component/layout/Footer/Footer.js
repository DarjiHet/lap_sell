import React from "react";
// import playStore from "../../../images/playstore.png";
// import appStore from "../../../images/Appstore.png";
import "./Footer.css";
import logo1 from "../../../images/logo1.png"

const Footer = () => {
  return (
    <footer id="footer">
      <div className="leftFooter">
        {/* <h4>DOWNLOAD OUR APP</h4> */}
        {/* <p>Download App for Android and IOS mobile phone</p> */}
        <h4>Contact Us</h4>
         <a href="/help">Help</a> 
         <a href="/about">About-us</a>
        {/* <img src={playStore} alt="playstore" /> */}
        {/* <img src={appStore} alt="Appstore" /> */}
      </div>

      <div className="midFooter">
        <h1>Lapsell</h1>
        <p>Best user experience is our first priority</p>

        <p>Copyrights 2024 &copy; Lapsell Pvt.Ltd.</p>
        <img src={logo1} alt="lapsell logo" className="logo"/>
      </div>

      <div className="rightFooter">
        <h4>Terms of Service</h4>
        <a href="/terms">Terms and conditions</a>
        <a href="/privacypolicy">Privacy policy</a>
      </div>
    </footer>
  );
};

export default Footer;