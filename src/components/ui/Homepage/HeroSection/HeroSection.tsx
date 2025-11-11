import Image from "next/image";
import assets from "../../../../assets";
import Button from "../../Button/Button";
import { Container } from "../../Container/Container";

const HeroSection: React.FC = () => {
  return (
    <Container>
      <div className="container mx-auto flex flex-col lg:flex-row items-center my-20 relative">
        <div className="flex-1 relative">
          <div className="absolute -top-40 -left-28 h-[700px] w-[700px]">
            <Image src={assets.svgs.grid} alt="grid" />
          </div>

          <h1 className="text-4xl md:text-5xl font-semibold">
            Healthier Hearts
          </h1>
          <h1 className="text-4xl md:text-5xl font-semibold">Come From</h1>
          <h1 className="text-4xl md:text-5xl font-semibold text-[#0E82FD]">
            Preventive Care
          </h1>

          <p className="text-gray-500 text-lg md:text-xl my-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
            Necessitatibus amet unde ut veniam, nemo facilis vero qui.
            Necessitatibus amet unde ut veniam, nemo facilis vero qui.
          </p>

          <div className="flex gap-4">
            <Button variant="contained">Make Appointment</Button>
            <Button variant="outlined">Contact Us</Button>
          </div>
        </div>

        <div className="flex-1 flex justify-center items-start relative mt-10 lg:mt-0 p-1">
          <div className="absolute -top-8 left-74 w-24 h-24">
            <Image
              src={assets.svgs.arrow}
              width={100}
              height={100}
              alt="arrow"
            />
          </div>

          <div className="flex gap-2">
            <div className="mt-16">
              <Image
                src={assets.images.doctor1}
                width={240}
                height={380}
                alt="doctor1"
              />
            </div>
            <div>
              <Image
                src={assets.images.doctor2}
                width={240}
                height={350}
                alt="doctor2"
              />
            </div>
          </div>

          <div className="absolute top-[260px] left-[220px]">
            <Image
              src={assets.images.doctor3}
              width={240}
              height={240}
              alt="doctor3"
            />
          </div>

          <div className="absolute bottom-[-16px] right-16 -z-10">
            <Image
              src={assets.images.stethoscope}
              width={180}
              height={180}
              alt="stethoscope"
            />
          </div>
        </div>
      </div>
    </Container>
  );
};

export default HeroSection;
