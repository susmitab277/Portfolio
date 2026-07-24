import React from 'react'
import '../components/style.css'
import { BsWhatsapp, BsLinkedin, BsGithub } from 'react-icons/bs'
const Footer = () => {
  return (
    <div className='footer-container'>
        <div className='footer-content '>
            <div className='footer-col1'>
                <h1 className='col1-title'>Susmita Biswas</h1>
                <div className='col1-desc'>
                <p>Hi, I'm Susmita, a Frontend Developer based in Bengaluru. After years in IT, 
I found my passion in building React.js applications with clean, intuitive design.</p> 
                </div>
            </div>
            <div className='footer-col2'>
                <div className='footer-links'>
                    <h2>Important Links</h2>
                    <ul>
                        <li><a href='/portfolio'>Home</a></li>
                        <li><a href='/about'>About</a></li>
                        <li><a href='/projects'>Projects</a></li>
                        <li><a href='/contact'>Contact</a></li>
                    </ul>
                </div>
            </div>
            <div className='footer-col3'>
            <div className='footer-soclinks'>
                    <h2>Social Media Links</h2>
                    <ul>
                        <li className='whats'><BsWhatsapp/>  +918105871596</li>
                        <li><a href='https://www.linkedin.com/in/susmita-biswas-5844b0169/'><BsLinkedin/>  Linked In</a></li>
                        <li><a href='https://github.com/susmitab277'><BsGithub/>  Git HUb</a></li>
                    </ul>
                </div>
            </div>
        </div>
        <div className='footer-copyright'>
        <p>© 2026 My portfolio | Designed By Susmita Biswas</p>
        </div>
    </div>
  )
}


export default Footer