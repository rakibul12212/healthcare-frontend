/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import { Container } from "../../Container/Container";
import Button from "../../Button/Button";
import { IoLocationOutline } from "react-icons/io5";

const TopRatedDoctors = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/doctor?page=1&limit=3`,
  );
  const { data: doctors } = await res.json();
  // console.log (doctors);
  return (
    <div
      className="my-10 py-48 bg-[rgba(20,20,20,0.1)]"
      style={{ clipPath: "polygon(0 0,100% 25%,100% 100%,0 75%)" }}
    >
      <Container>
        <div className="py-10">
          <div className="text-center ">
            <p className="text-3xl font-semibold">Our Top Rated Doctors</p>
            <p className="text-gray-500 text-lg md:text-xl mt-2">
              Access to expert physicians and surgeons,advanced technologies
            </p>
            <p className="text-gray-500 text-lg md:text-xl ">
              and to-qualities surgery facilities right here
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 mt-12">
            {doctors.map((doctor: any) => (
              <div
                key={doctor.id}
                className="bg-white  rounded-md shadow-md hover:shadow-2xl hover:shadow-blue-100  transition-shadow duration-300"
              >
                <div className="w-full  overflow-hidden rounded-md">
                  <Image
                    src={doctor.profilePhoto}
                    alt={doctor.name}
                    width={500}
                    height={500}
                  />
                </div>

                <div className="p-3">
                  <div className="mt-2 space-y-1">
                    <p className="text-xl font-semibold text-gray-900">
                      {doctor.name}
                    </p>
                    <p className="text-sm text-gray-600">
                      {doctor.qualification} • {doctor.designation}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-gray-500 mt-3 text-sm">
                    <span className="text-lg">
                      <IoLocationOutline />
                    </span>
                    <span>{doctor.address}</span>
                  </div>

                  <div className="flex justify-between mt-6 gap-4">
                    <Button fullWidth>Book Now</Button>
                    <Button variant="outlined" fullWidth>
                      View Profile
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="flex justify-center mt-10">
            <Button variant="outlined">View All Doctors</Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default TopRatedDoctors;
