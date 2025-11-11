"use client";
import Link from "next/link";
import { Container } from "../../ui/Container/Container";
import Image from "next/image";
import facebookIcon from "../../../assets/landing_page/facebook.png";
import instagramIcon from "../../../assets/landing_page/instagram.png";
import twitterIcon from "../../../assets/landing_page/twitter.png";
import linkedIcon from "../../../assets/landing_page/linkedin.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-[rgba(17,26,34)] py-20">
      <Container>
        <div className="space-x-6 text-center">
          <Link href="/" className="text-white hover:text-blue-600 font-medium">
            Consultation
          </Link>
          <Link href="/" className="text-white hover:text-blue-600 font-medium">
            Health Plans
          </Link>
          <Link href="/" className="text-white hover:text-blue-600 font-medium">
            Medicine
          </Link>
          <Link href="/" className="text-white hover:text-blue-600 font-medium">
            Diagnostics
          </Link>
          <Link href="/" className="text-white hover:text-blue-600 font-medium">
            NGOs
          </Link>
        </div>
        <div className="flex justify-center gap-x-4 py-8">
          <Image src={facebookIcon} width={30} height={30} alt="facebook" />
          <Image src={instagramIcon} width={30} height={30} alt="instagram" />
          <Image src={twitterIcon} width={30} height={30} alt="twitter" />
          <Image src={linkedIcon} width={30} height={30} alt="linkedin" />
        </div>
        <div className="border border-dashed border-gray-400"></div>
        <div className="text-white flex justify-between py-8">
          <div>
            <p>&copy;{currentYear} HealthCare. All Right Reserved</p>
          </div>
          <Link href="/">
            <p className="text-3xl font-bold ">
              Health<span className="text-[#0E82FD]">Care</span>
            </p>
          </Link>
          <div>
            <p>Peicacy Policy | Terms & Condition</p>
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;
