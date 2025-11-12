"use client";
import Link from "next/link";
import { Container } from "../../ui/Container/Container";
import dynamic from "next/dynamic";

const Navbar = () => {
  const AuthButton = dynamic(() => import("../../ui/AuthButton/AuthButton"), {
    ssr: false,
  });
  return (
    <Container className="sticky top-0 z-10 bg-white">
      <nav className="w-full  py-4  flex items-center justify-between ">
        <Link href="/">
          <p className="text-3xl font-bold ">
            Health<span className="text-[#0E82FD]">Care</span>
          </p>
        </Link>

        <div className="space-x-6">
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Consultation
          </Link>
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Health Plans
          </Link>
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Medicine
          </Link>
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            Diagnostics
          </Link>
          <Link
            href="/"
            className="text-gray-700 hover:text-blue-600 font-medium"
          >
            NGOs
          </Link>
        </div>
        {/* <div>
          {userInfo?.userId ? (
            <Button variant="danger" onClick={() => handleLogOut()}>
              Log out
            </Button>
          ) : (
            <Link href="/login">
              <Button>Log in</Button>
            </Link>
          )}
        </div> */}
        <AuthButton />
      </nav>
    </Container>
  );
};

export default Navbar;
