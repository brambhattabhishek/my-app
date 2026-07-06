import ClearIcon from "@mui/icons-material/Clear";
import { useNavigate } from "react-router-dom";
import Dropdown from "./Dropdown";

const PopupComponent = ({
  popupTitle,
  userId,
  userFirstName,
  userLastName,
  userMiddleName,
  userAge,
  setShowPopup,
  city
  
}) => {
  const navigate = useNavigate();

  const YesAlert = () => {
    let users = JSON.parse(sessionStorage.getItem("users")) || [];
    const user = {
      firstName: userFirstName,
      lastName: userLastName,
      middleName: userMiddleName,
      age: Number(userAge),
      city: city
    };

    if (popupTitle === "User Details Updated") {
      const index = users.findIndex(
        (item) => item.id === Number(userId)
      );

      if (index !== -1) {
        users[index] = {
          ...users[index],
          ...user,
        };
      }
    } else {
      const newId =
        users.length === 0
          ? 1
          : Math.max(...users.map((u) => u.id)) + 1;

      users.push({
        id: newId,
        ...user,
      });
    }
 
    sessionStorage.setItem("users", JSON.stringify(users));
    console.log(`"User details saved/updated successfully" \n ${JSON.stringify(users)}`);
    setShowPopup(false);
    navigate("/");
  };

  return (
    <>
      <div className="modal-overly"></div>

      <div className="confirm_modal">
        <div className="popup-text">
          <h3>{popupTitle}</h3>

          <span
            className="close_icon"
            onClick={() => setShowPopup(false)}
          >
            <ClearIcon />
          </span>

          <p>
            Are you sure you want to{" "}
            {popupTitle === "User Details Updated"
              ? "update"
              : "save"}{" "}
            this user?
          </p>
        </div>

        <div className="popup-buttons">
          <button className="ok_btn" onClick={YesAlert}>
            Yes
          </button>

          <button
            className="ok_btn"
            onClick={() => setShowPopup(false)}
          >
            No
          </button>
        </div>
      </div>
    </>
  );
};

export default PopupComponent;