import { useOutletContext } from "react-router-dom";
import type { Context } from "../../../helpers/types";
import { useNavigate } from "react-router-dom";
export const Profile = () => {
  const { user } = useOutletContext<Context>();

  if (!user) {
    const navigate = useNavigate();
    navigate("/signin");
    return null;
  }

  return (
    <div>
      <img src={user.avatar} alt="avatar" />
      <h2>
        {user.firstName} {user.lastName}
      </h2>
    </div>
  );
};