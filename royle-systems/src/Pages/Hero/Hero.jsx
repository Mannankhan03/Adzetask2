import CountUp from "react-countup";
import "@fontsource/poppins";
import "./Hero.css";
import herovideo from "../../assets/hero-video.mp4";
import { FaArrowRight } from "react-icons/fa";

const Hero = () => {
  return (
    <div className="hero-section">
      <video autoPlay loop muted playsInline className="background-video">
        <source src={herovideo} type="video/mp4" />
      </video>

      <div className="overlay-text-video">
        <h1>Manufacturers of High Precision Equipment</h1>
        <p>Manufacturers of High Precision Equipment</p>
        <button className="learn-more-btn">
          Learn More <FaArrowRight />
        </button>
      </div>

      <div className="count-box">
        <div className="countNum">
          <h2>
            <CountUp end={20000} duration={5} separator="," />+
          </h2>
          <p>Km of Cable produced annually</p>
        </div>
        <div className="countNum">
          <h2>
            <CountUp end={30} duration={5} />+
          </h2>
          <p>Years of Industry Expertise</p>
        </div>
        <div className="countNum">
          <h2>
            <CountUp end={100} duration={5} />+
          </h2>
          <p>Cable & wire Variants</p>
        </div>
        <div className="countNum">
          <h2>
            <CountUp end={50000} duration={5} separator="," />
          </h2>
          <p>sq. ft. State-of-art plant</p>
        </div>
      </div>
    </div>
  );
};

export default Hero;
