/* eslint-disable @typescript-eslint/no-explicit-any */
import Image from "next/image";
import Button from "../../Button/Button";
import { Container } from "../../Container/Container";

const Specialist = async () => {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BACKEND_API_URL}/specialties`,
    {
      next: {
        revalidate: 30,
      },
    },
  );
  const { data: specialties } = await res.json();
  return (
    <Container>
      <div className="my-20">
        <div>
          <p className="text-3xl font-semibold">
            Explore treatment across specialties
          </p>
          <p className="text-gray-500 text-lg md:text-xl my-2">
            Find experienced doctors across all specialties
          </p>
        </div>
        <div className="grid grid-cols-6 gap-6 mt-10">
          {specialties.map((specialty: any) => (
            <div
              key={specialty.id}
              className="flex flex-col items-center text-center border border-gray-300 p-6 rounded-lg shadow-md hover:shadow-2xl hover:shadow-blue-100 transition-shadow duration-300"
            >
              <div className="w-20 h-20 flex items-center justify-center">
                <Image
                  src={specialty.icon}
                  alt={specialty.title}
                  width={70}
                  height={60}
                  className="object-contain"
                />
              </div>
              <p className="mt-4 font-medium">{specialty.title}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-center mt-10">
          <Button variant="outlined">View All</Button>
        </div>
      </div>
    </Container>
  );
};

export default Specialist;
