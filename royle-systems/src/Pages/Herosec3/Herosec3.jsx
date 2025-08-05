import "../Herosec3/Herosec3.CSS";
import EngineerMachine from "../../assets/EngineerMachine.png";

const  Herosec3 = () => {
  return (
    <section className="Machine-section">
      <div className="heading">
        <h2>
          Engineered for <span className="highlight">Performance</span>
        </h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
          eiusmod tempor incididunt ut labore.
        </p>
      </div>

      <div className="card-container">
        <div className="card">
          <img src={EngineerMachine} alt="Machine 1" />
        </div>
        <div className="card">
          <img src={EngineerMachine} alt="Machine 2" />
        </div>
        <div className="card">
          <img src={EngineerMachine} alt="Machine 3" />
        </div>
      </div>
    </section>
  );
};

export default Herosec3;
