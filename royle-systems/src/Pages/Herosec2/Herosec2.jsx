import "./Herosec2.css";
import workerImg from "../../assets/workerimage.jpg";
import wiresImg from "../../assets/wireimage.jpg";

import { CgPlayButton } from "react-icons/cg";
import { FaArrowRight } from "react-icons/fa";

const Herosec2 = () => {
  return (
    <section className="who-we-are-section">
      <div className="image-column">
        <img src={workerImg} alt="Worker" className="tall-image" />

        <div className="bottom-right-image">
          <img src={wiresImg} alt="Wires" className="square-image" />

          <div className="video-box">
            <p className="video-text">
              <span className="video-desc">
                Lorem ipsum dolor sit amet,
                <br />
                consectetur adipiscing
              </span>
            </p>
            <div className="play-button">
              <CgPlayButton />
            </div>
          </div>
        </div>
      </div>
      <div className="text-column">
        <h2>
          <span className="highlight">Who</span> we are
        </h2>
        <p className="desc">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore. Lorem ipsum dolor sit amet,
          consectetur adipiscing elit, sed do eiusmod tempor incididunt ut
          labore. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed
          do eiusmod tempor incididunt ut labore.
        </p>
        <button className="learn-more-btn-herosec2">
          Learn More <FaArrowRight />
        </button>
      </div>
    </section>
  );
};

export default Herosec2;
