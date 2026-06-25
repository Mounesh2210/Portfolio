import { useState } from "react";
import "./Contact.css";

export default function ContactForm() {
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const onSubmit = async (event) => {
    event.preventDefault();

    setLoading(true);
    setResult("");

    try {
      const formData = new FormData();
        formData.append("access_key", import.meta.env.VITE_WEB3FORMS_KEY);
        formData.append("name", event.target.name.value);
        formData.append("email", event.target.email.value);
        formData.append("message", event.target.message.value);

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setResult("✅ Message sent successfully!");
        event.target.reset();
      } else {
        setResult("❌ Failed to send message.");
      }
    } catch (error) {
      console.error(error);
      setResult("❌ Something went wrong. Please try again.");
    }

    setLoading(false);
  };

  return (
    <section id="contact" className="contact" >
        <div className='project-title'>Contact Me</div>

        <div className="contact-main">
            <div className="contact-left">
                {/* <span>Get In Touch</span> */}
                <h2>Get In Touch</h2>
                <div className="details"><span><i className="ri-phone-fill"></i></span>+91 9791731075</div>
                <div className="details"><span><i className="ri-whatsapp-line"></i></span>+91 9791731075</div>
                <div className="details"><span><i className="ri-mail-fill"></i></span>mouneshvaiyapurisamy@gmail.com</div>
                <div className="details"><span><i className="ri-github-fill"></i></span><a href="https://github.com/Mounesh2210">GitHub Profile</a></div>
                <div className="details"><span><i className="ri-linkedin-fill"></i></span><a href="https://www.linkedin.com/in/mounesh-vaiyapurisamy-417871282/">Linkedin</a></div>
                <div className="details"><span><i className="ri-map-pin-2-fill"></i></span>Karumathampatti, Coimbatore, Tamil Nadu</div>
            </div>

            <div className="contact-right">
                <form className="contact-form" onSubmit={onSubmit}>
                <h4>Name</h4>
                <input type="text" name="name" placeholder="Your Name" required/>
                <h4>Email</h4>
                <input type="email" name="email" placeholder="Your Email" required/>
                <h4>Message</h4>
                <textarea name="message" placeholder="Your Message" required/>

                <button type="submit" disabled={loading}>
                  {loading ? "Sending..." : "Send Message"}
                </button>

                {result && (<p className="result-message">{result}</p> )}
              </form>
            </div>
        </div>

    </section>
  );
}