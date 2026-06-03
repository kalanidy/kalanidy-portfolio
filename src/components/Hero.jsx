import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";

function Hero() {

  return (
    <section
      style={{
        height:"100vh",
        display:"flex",
        justifyContent:"center",
        alignItems:"center",
        flexDirection:"column",
        textAlign:"center"
      }}
    >
      <h1
        style={{
          fontSize:"6rem",
          color:"#00A3FF"
        }}
      >
        KALANIDY A
      </h1>
    

      <TypeAnimation
        sequence={[
          "Machine Learning Engineer",
          2000,
          "Full Stack Developer",
          2000,
          "AI Enthusiast",
          2000
        ]}
        repeat={Infinity}
        style={{
          fontSize:"2rem"
        }}
      />

            <a
        href="/Kalanidy_Resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="bmw-btn"
        >
        View Resume
        </a>
        
    </section>
  );
}

export default Hero;