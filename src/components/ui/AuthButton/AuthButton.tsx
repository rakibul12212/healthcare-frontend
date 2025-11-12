import { getUserInfo, removeUser } from "@/src/services/auth.services";
import { useRouter } from "next/navigation";
import Button from "../Button/Button";
import Link from "next/link";


const AuthButton = () => {
    const router =useRouter()
      const userInfo = getUserInfo();
      // console.log (userInfo);
      const handleLogOut = () => {
        removeUser();
        router.refresh()
      };
    return (
      <div>
        {userInfo?.userId ? (
          <Button variant="danger" onClick={() => handleLogOut()}>
            Log out
          </Button>
        ) : (
          <Link href="/login">
            <Button>Log in</Button>
          </Link>
        )}
      </div>
    );
};

export default AuthButton;