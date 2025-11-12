/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import assets from "../../assets";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginUser } from "../../services/actions/loginUser";
import { storeUserInfo } from "../../services/auth.services";
import Button from "@/src/components/ui/Button/Button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export type FormValues = {
  email: string;
  password: string;
};

const LoginPage = () => {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<FormValues>();

  const onSubmit: SubmitHandler<FormValues> = async (values) => {
    console.log(values);
    try {
      const res = await loginUser(values);
      if (res?.data?.accessToken) {
        toast.success(res?.message);
        storeUserInfo({ accessToken: res?.data?.accessToken });
        router.push("/");
      }
    } catch (err: any) {
      console.error(err.message);
    }
  };
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <div className="bg-white shadow-2xl rounded-lg p-10 w-full max-w-md md:max-w-lg">
        {/* Logo + Title */}
        <div className="flex flex-col items-center mb-6">
          <Image src={assets.svgs.logo} alt="logo" width={50} height={50} />
          <h2 className="text-xl font-semibold text-gray-800">
            Login HealthCare
          </h2>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <input
                type="email"
                placeholder="Email"
                {...register("email")}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <input
                type="password"
                placeholder="Password"
                {...register("password")}
                className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>
          </div>

          <div className="text-right">
            <Link href="/" color="#1586FD">
              forgot password ?
            </Link>
          </div>

          <Button fullWidth type="submit">
            LOGIN
          </Button>
        </form>

        <p className="text-center text-gray-600 text-sm mt-4">
          Don’t have an account?{" "}
          <Link
            href="/register"
            className="text-blue-600 cursor-pointer hover:underline"
          >
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;
