import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhoneAlt,
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact">

      <h1 className="title">
        CONNECTED DRIVE
      </h1>

      <div className="grid">

        <div className="card">
          <FaPhoneAlt
            size={40}
            color="#00A3FF"
          />

          <h2 style={{marginTop:"20px"}}>
            Phone
          </h2>

          <p style={{marginTop:"10px"}}>
            8072937265
          </p>
        </div>

        <div className="card">
          <FaEnvelope
            size={40}
            color="#00A3FF"
          />

          <h2 style={{marginTop:"20px"}}>
            Email
          </h2>

          <p style={{marginTop:"10px"}}>
            kalanidy2312009@ssn.edu.in
          </p>
        </div>

        <div className="card">
          <FaLinkedin
            size={40}
            color="#00A3FF"
          />

          <h2 style={{marginTop:"20px"}}>
            LinkedIn
          </h2>

          <a
            href="https://www.linkedin.com/in/kalanidy/"
            target="_blank"
            rel="noreferrer"
          >
            Visit Profile →
          </a>
        </div>

        <div className="card">
          <FaGithub
            size={40}
            color="#00A3FF"
          />

          <h2 style={{marginTop:"20px"}}>
            GitHub
          </h2>

          <a
            href="https://github.com/kalanidy"
            target="_blank"
            rel="noreferrer"
          >
            View Projects →
          </a>
        </div>

      </div>

      <div
        className="card"
        style={{
          marginTop:"40px",
          textAlign:"center"
        }}
      >
        <h2
          style={{
            color:"#00A3FF",
            marginBottom:"15px"
          }}
        >
          READY TO BUILD SOMETHING AMAZING?
        </h2>

        <p>
          Open for internships, AI projects,
          full-stack development and collaborations.
        </p>

        <button
          className="bmw-btn"
          style={{marginTop:"20px"}}
          onClick={() =>
            window.location.href =
              "mailto:kalanidy2312009@ssn.edu.in"
          }
        >
          Start Engine 🚀
        </button>
      </div>

    </section>
  );
}

export default Contact;