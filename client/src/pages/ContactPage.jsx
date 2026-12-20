import Footer from '../components/Footer';

const ContactPage = () => (
  <>
    <section className="page">
      <div className="container">
        <div className="card" style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h1>Contact Us</h1>
          <p>Need help or want to partner with us? Reach out to our placement team.</p>
          <form className="mt-2">
            <div className="form-group">
              <label>Name</label>
              <input placeholder="Your name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input placeholder="Your email" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea rows="4" placeholder="How can we assist you?" />
            </div>
            <button className="btn btn-primary">Send Message</button>
          </form>
        </div>
      </div>
    </section>
    <Footer />
  </>
);

export default ContactPage;
