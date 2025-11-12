/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import assets from "../../assets";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { modifyPayload } from "../../utils/modifyPayload";
import { registerPatient } from "../../services/actions/registerPatients";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Button from "@/src/components/ui/Button/Button";
import { loginUser } from "@/src/services/actions/loginUser";
import { storeUserInfo } from "@/src/services/auth.services";

interface IPatientData {
  name: string;
  email: string;
  contactNumber: string;
  address: string;
}
interface IPatientRegisterFormData {
  password: string;
  patient: IPatientData;
}

const RegisterPage = () => {
  const router = useRouter();

  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm<IPatientRegisterFormData>();

  const onSubmit: SubmitHandler<IPatientRegisterFormData> = async (values) => {
    const data = modifyPayload(values);
    // console.log (data);
    try {
      const res = await registerPatient(data);
      console.log(res);
      if (res?.data?.id) {
        toast.success(res?.message);

        const result = await loginUser({
          password: values.password,
          email: values.patient.email,
        });
        if (result?.data?.accessToken) {
          storeUserInfo({ accessToken: result?.data?.accessToken });
          router.push("/");
        }
      }
    } catch (err: any) {
      console.error(err.message);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-2xl rounded-lg p-10 w-full max-w-md md:max-w-2xl">
        <div className="flex flex-col items-center mb-6">
          <Image src={assets.svgs.logo} alt="logo" width={50} height={50} />
          <h2 className="text-xl font-semibold text-gray-800">
            Patient Register
          </h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Name"
              {...register("patient.name")}
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="email"
              placeholder="Email"
              {...register("patient.email")}
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="password"
              placeholder="Password"
              {...register("password")}
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="tel"
              placeholder="Contact Number"
              {...register("patient.contactNumber")}
              className="border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
            <input
              type="text"
              placeholder="Address"
              {...register("patient.address")}
              className="md:col-span-2 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />
          </div>

          <Button fullWidth type="submit">
            REGISTER
          </Button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-4">
          Do you already have an account?
          <Link
            href="/login"
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default RegisterPage;
