import { Container } from "../../Container/Container";

const Stats = () => {
  return (
    <Container>
      <div className="bg-linear-to-r from-blue-700 to-cyan-400 text-white grid grid-cols-4 justify-around text-center py-8 rounded-xl my-20">
        <div >
          <p className="text-3xl">180+</p>
          <p>Expert Doctors</p>
        </div>
        <div>
          <p className="text-3xl">126+</p>
          <p>Expert Services</p>
        </div>
        <div>
          <p className="text-3xl">10K+</p>
          <p>Happy Patients</p>
        </div>
        <div>
          <p className="text-3xl"> 150+</p>
          <p>Best Award Winners</p>
        </div>
      </div>
    </Container>
  );
};

export default Stats;
