import { useAuthToken } from "../../hooks/useAuthToken";
import { useNavigate } from "react-router-dom";
import { Avatar } from "./avatar";
import { Button } from "./button";

export default function ProfileMenu() {
  const { removeToken } = useAuthToken();
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate("/auth");
  };

  return (
    <div className="flex items-center gap-3">
      <Avatar>
        {/* You can add user initials or image here */}
      </Avatar>
      <Button variant="outline" onClick={handleLogout}>
        Logout
      </Button>
    </div>
  );
}
