import React from 'react'
import './Skillimagestyle.css'

const Aboutpage = () => {
  return (
    <div className='exprience-container'>
    <p className='exprience-title'>Work Exprience</p>
<div className='exprience-desc'>
  <div className='exprience-summ'>
    <p>Hi. I'm Susmita, nice to meet you. Please take a look around.</p>
  </div>
  <div className='exp-resume'>
    <p>I'm a Frontend Developer with 7+ years of IT experience, specializing in 
React.js, JavaScript, and building responsive, component-based web applications. 
My background spans enterprise application support and full-stack development 
training, giving me a practical understanding of both user-facing interfaces 
and the systems behind them. I enjoy solving problems end-to-end — from clean, 
functional UI to debugging root causes — and thrive working under deadlines 
in collaborative, fast-paced teams.
.</p> 
    <div className='resume'>
<a
  href="/Susmita_Biswas_Frontend_Developer_Resume.pdf"
  download="Susmita_Biswas_Frontend_Developer_Resume.pdf"
  className="btn"
>
  Download Resume
</a>    </div> 
  </div>
</div>
</div>
  )
}

export default Aboutpage;