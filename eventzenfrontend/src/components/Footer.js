import React from "react";
import "../App.css";

function Footer(){

  return(
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-left">

          <h3 className="footer-brand">EventZen</h3>
          <p className="footer-desc">
            Smart event management platform used by
            <b> 180,000+ users</b> to manage events,
            venues and vendors efficiently.
          </p>
        </div>

        <div className="footer-right">
          <p>📍 Manipal, Karnataka</p>
          <p>📞 +91 98765 43210</p>
          <p>✉ support@eventzen.com</p>
        </div>

      </div>
      <div className="footer-bottom">
        © 2026 EventZen
      </div>

    </footer>
  );
}

export default Footer;