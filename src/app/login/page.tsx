/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import Image from "next/image";
import assets from "../../assets";
import Link from "next/link";
import { FieldValues } from "react-hook-form";
import { loginUser } from "../../services/actions/loginUser";
import { storeUserInfo } from "../../services/auth.services";
import Button from "@/src/components/ui/Button/Button";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import Form from "@/src/components/Forms/Form";
import Input from "@/src/components/Forms/Input";

const LoginPage = () => {
  const router = useRouter();

  const handleLogin = async (values: FieldValues) => {
    // console.log(values);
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
        <div className="flex flex-col items-center mb-6">
          <Image src={assets.svgs.logo} alt="logo" width={50} height={50} />
          <h2 className="text-xl font-semibold text-gray-800">
            Login HealthCare
          </h2>
        </div>

        <Form onSubmit={handleLogin}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              type="email"
              placeholder="Email"
              name="email"
              required={true}
            />
            <Input
              type="password"
              placeholder="Password"
              name="password"
              required={true}
            />
          </div>

          <div className="text-gray-500 text-right py-4">
            <Link href="/" color="#1586FD">
              forgot password ?
            </Link>
          </div>

          <Button fullWidth type="submit">
            LOGIN
          </Button>
        </Form>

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
