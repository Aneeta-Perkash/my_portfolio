import React from 'react';
import './Contact.css';
import theme_pattern from '../../assets/theme_pattern.svg';
import mail_icon from '../../assets/mail_icon.svg';
import location_icon from '../../assets/location_icon.svg';
import call_icon from '../../assets/call_icon.svg';


const Contact = () => {


  const onSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData(event.target);

    formData.append("access_key", "dbdeb537-b2cb-49c2-835e-a68fd801b69f");

    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json"
      },
      body: json
    }).then((res) => res.json());

    if (res.success) {
      // console.log("Success", res);
      alert(res.message);
    }
  };




  return (
    <div id='contact' className='contact'>
      <div className="contact-title">
        <h1>Get in touch</h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
            <h1>Let's talk</h1>
            <p>
  I'm currently available to take on new projects, 
  whether it's building a modern website, developing a 
  responsive web application, or improving an existing platform. 
  {/* I enjoy collaborating with clients to bring their ideas to life 
  and delivering clean, efficient, and user-friendly solutions. 
  If you have a project in mind, I’d be excited to discuss how 
  we can work together to make it happen. */}
</p>
<div className="contact-details">
    <div className="contact-detail">
     <img src={mail_icon} alt="" /> <p>anumrajj@gmail.com</p>
    </div>
     <div className="contact-detail">
        <img src={location_icon} alt="" /> <p>+92-825-524</p>
    </div>
     <div className="contact-detail">
        <img src={call_icon} alt="" /> <p>Pakistan</p>
    </div>
</div>
        </div>
        <form onSubmit={onSubmit} className="contact-right">
         <label htmlFor="">Your Name</label>
         <input type="text" placeholder='Enter your name' name='name' />
         <label htmlFor="">YourEmail</label>
         <input type="email" placeholder='Enter your nemail' name='email' />
         <label htmlFor="">Write your massage here</label>
         <textarea name="message" rows="8" placeholder='Enter your message'></textarea>
         <button type='submit' className="contact-submit">Submit now</button>
        </form>
      </div>
    </div>
  )
}

export default Contact
