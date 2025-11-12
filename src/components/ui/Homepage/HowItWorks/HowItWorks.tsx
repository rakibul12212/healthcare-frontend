import { Container } from "../../Container/Container";
import Image from "next/image";
import femaleDocImg from "../../../../assets/how-it-works-img.png";
import searchIcon from "../../../../assets/icons/search-icon.png";
import doctorIcon from "../../../../assets/icons/doctor-icon.png";
import appointmentIcon from "../../../../assets/icons/appointment-icon.png";
import charityIcon from "../../../../assets/icons/charity-icon.png";

const HowItWorks = () => {
  return (
    <Container>
      <div className="my-20">
        <div>
          <p className="text-[#0E82FD] text-lg md:text-xl font-semibold mt-2">
            How it Works
          </p>
          <p className="text-3xl font-semibold">
            4 Easy Steps to Get Your Solution
          </p>
          <p className="text-gray-500 text-lg md:text-xl  mt-2">
            Access to expert physicians and surgeons, advanced technologies
          </p>
          <p className="text-gray-500 text-lg md:text-xl  ">
            and top-quality surgery facilities right here.
          </p>
        </div>
        <div className="flex justify-between items-center mt-20">
          <div>
            <Image src={femaleDocImg} alt="doctor image" />
          </div>
          <div className="grid grid-cols-2 gap-6 items-center">
            <div className="p-4 border border-gray-300 rounded-xl shadow-md hover:shadow-xl hover:shadow-blue-100 transition-shadow duration-300">
              <Image src={searchIcon} alt="search-icon" />
              <p className="text-lg font-semibold my-2">Search Doctor</p>
              <p className="max-w-60">
                Dolor sit amet consectetur. Scelerisque in eu mauris volutpat
                Ornare .
              </p>
            </div>
            <div className="p-4 border border-gray-300 rounded-xl shadow-md hover:shadow-xl hover:shadow-blue-100 transition-shadow duration-300">
              <Image src={doctorIcon} alt="doctor-icon" />
              <p className="text-lg font-semibold my-2">Check Doctor Profile</p>
              <p className="max-w-60">
                Dolor sit amet consectetur. Scelerisque in eu mauris volutpat
                Ornare .
              </p>
            </div>
            <div className="p-4 border border-gray-300 rounded-xl shadow-md hover:shadow-xl hover:shadow-blue-100 transition-shadow duration-300">
              <Image src={appointmentIcon} alt="appointment-icon" />
              <p className="text-lg font-semibold my-2">Schedule Appointment</p>
              <p className="max-w-60">
                Dolor sit amet consectetur. Scelerisque in eu mauris volutpat
                Ornare .
              </p>
            </div>
            <div className="p-4 border border-gray-300 rounded-xl shadow-md hover:shadow-xl hover:shadow-blue-100 transition-shadow duration-300">
              <Image src={charityIcon} alt="charity-icon" />
              <p className="text-lg font-semibold my-2">Get Your Solution</p>
              <p className="max-w-60">
                Dolor sit amet consectetur. Scelerisque in eu mauris volutpat
                Ornare .
              </p>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
};

export default HowItWorks;
