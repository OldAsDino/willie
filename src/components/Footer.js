import "./FooterStyles.css";
import React from 'react'
const Footer = () => {
  return (
    <div>
      <div className="footer">
        <div className="footer-container">
            <p>© 2026 Willie. All rights reserved.</p>
            <div className ="left">
                <div className ="contact">
                        <a href="mailto:willie.k9d@gmail.com" style={{color: "#fff", textDecoration: "underline" }}>
willie.k9d@gmail.com</a>
                </div>
                </div>
            <div className ="right">
                <a href="https://www.linkedin.com/in/williekang/" target="_blank" rel="noreferrer">LinkedIn</a>
                
            </div>
        </div>
      </div>
    </div>
  )
}

export default Footer
