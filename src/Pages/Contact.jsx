import { IconMail, IconMailOpened, IconPhone } from "@tabler/icons-react";
import Footer from "../components/Footer";
import HeroPages from "../components/HeroPages";
import { IconLocation } from "@tabler/icons-react";

function Contact() {
  return (
    <>
      <section className="contact-page">
        <HeroPages name="Contact" />
        <div className="container">
          <div className="contact-div">
            <div className="contact-div__text">
              <h2>Need additional information?</h2>
              <p>
                Planning a trip around Kuching? Explore our sample enquiry form. This is a fictional service and messages are not sent.
              </p>
              <a href="/">
                <IconPhone /> &nbsp; Demo enquiries only
              </a>
              <a href="/">
                <IconMail /> &nbsp; hello@kuchingdrive.example
              </a>
              <a href="/">
                <IconLocation />
                &nbsp; Kuching, Sarawak, Malaysia
              </a>
            </div>
            <div className="contact-div__form">
              <form onSubmit={(e) => { e.preventDefault(); window.alert('Demo only — no message sent.'); }}>
                <label>
                  Full Name <b>*</b>
                </label>
                <input type="text" placeholder='E.g: "Joe Shmoe"'></input>

                <label>
                  Email <b>*</b>
                </label>
                <input type="email" placeholder="youremail@example.com"></input>

                <label>
                  Tell us about it <b>*</b>
                </label>
                <textarea placeholder="Write Here.."></textarea>

                <button type="submit">
                  <IconMailOpened />
                  &nbsp; Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        <div className="book-banner">
          <div className="book-banner__overlay"></div>
          <div className="container">
            <div className="text-content">
              <h2>Book a car by getting in touch with us</h2>
              <span>
                <IconPhone width={40} height={40} />
                <h3>Demo enquiries only</h3>
              </span>
            </div>
          </div>
        </div>
        <Footer />
      </section>
    </>
  );
}

export default Contact;
