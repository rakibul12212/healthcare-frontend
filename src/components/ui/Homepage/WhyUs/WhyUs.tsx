import { Container } from "../../Container/Container";
// import assets from "@/assets";
import assets from "../../../../assets";
import chooseUsImg from "../../../../assets/choose-us.png";
import Image from "next/image";

const WhyUs = () => {
  const servicesData = [
    {
      imageSrc: assets.svgs.award,
      title: "Award Winning Service",
      description:
        "Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui offici",
    },
    {
      imageSrc: assets.svgs.care,
      title: "Best Quality Pregnancy Care",
      description:
        "Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui offici",
    },
    {
      imageSrc: assets.svgs.equipment,
      title: "Complete Medical Equipments",
      description:
        "Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui offici",
    },
    {
      imageSrc: assets.svgs.call,
      title: "Dedicated Emergency Care",
      description:
        "Duas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui offici",
    },
  ];
  return (
    <Container>
      <div className="text-center ">
        <p className="text-[#0E82FD] text-lg md:text-xl font-semibold mt-2">
          Why Us
        </p>
        <p className="text-3xl font-semibold">Why Choose Us</p>
      </div>
      <div className="flex justify-between items-center">
        <div className="mt-20">
          <div className="bg-gray-200 flex gap-x-4 items-center justify-space-between  p-4 my-4 rounded-[10px_10px_100px_10px]">
            <div className="p-2 bg-white rounded-md">
              <Image src={servicesData[0].imageSrc} width={40} alt="award" />
            </div>
            <div className="max-w-lg">
              <p className="text-2xl font-semibold"> {servicesData[0].title}</p>
              <p className="text-gray-500 mt-2">
                {servicesData[0].description}
              </p>
            </div>
          </div>
          <div className="bg-gray-200 flex gap-x-4 items-center justify-space-between  p-4 my-4 rounded-[10px_100px_10px_10px]">
            <div className="p-2 bg-white rounded-md">
              <Image src={servicesData[1].imageSrc} width={40} alt="award" />
            </div>
            <div className="max-w-lg">
              <p className="text-2xl font-semibold"> {servicesData[1].title}</p>
              <p className="text-gray-500 mt-2">
                {servicesData[1].description}
              </p>
            </div>
          </div>
          <div className="bg-gray-200 flex gap-x-4 items-center justify-space-between  p-4 my-4 rounded-[10px_10px_100px_10px]">
            <div className="p-2 bg-white rounded-md">
              <Image src={servicesData[2].imageSrc} width={40} alt="award" />
            </div>
            <div className="max-w-lg">
              <p className="text-2xl font-semibold"> {servicesData[2].title}</p>
              <p className="text-gray-500 mt-2">
                {servicesData[2].description}
              </p>
            </div>
          </div>
          <div className="bg-gray-200 flex gap-x-4 items-center justify-space-between  p-4 my-4 rounded-[10px_100px_10px_10px]">
            <div className="p-2 bg-white rounded-md">
              <Image src={servicesData[3].imageSrc} width={40} alt="award" />
            </div>
            <div className="max-w-lg">
              <p className="text-2xl font-semibold"> {servicesData[3].title}</p>
              <p className="text-gray-500 mt-2">
                {servicesData[3].description}
              </p>
            </div>
          </div>
        </div>
        <div>
          <Image src={chooseUsImg} width={450} alt="choose us" />
        </div>
      </div>
    </Container>
  );
};

export default WhyUs;
