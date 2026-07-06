import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import NavBar from "../navingation/NavBar";
import PopupComponent from "../component/PopupComponent";
import Dropdown from "../component/Dropdown";

const CreateForm = () => {

    
    const { id } = useParams();

    const [userId, setUserId] = useState("");
    const [userFirstName, setUserFirstName] = useState("");
    const [userLastName, setUserLastName] = useState("");
    const [userMiddleName, setUserMiddleName] = useState("");
    const [userAge, setUserAge] = useState("");
    const [city, setCity] = useState("");

    const [showPopup, setShowPopup] = useState(false);

    useEffect(() => {
        if (!id) return;

        const users = JSON.parse(sessionStorage.getItem("users")) || [];

        const existingUser = users.find(
            (item) => item.id === Number(id)
        );

        if (existingUser) {
            setUserId(existingUser.id);
            setUserFirstName(existingUser.firstName);
            setUserLastName(existingUser.lastName);
            setUserMiddleName(existingUser.middleName);
            setUserAge(existingUser.age);
            setCity(
                typeof existingUser.city === "string"
                    ? existingUser.city
                    : ""
            );
        } else {
            console.log("User not found");
        }
    }, [id]);

    return (
        <>
            <NavBar
                title="User Details Form"
                showButton={false}
                BackButton={true}
               
            />

            {showPopup && (
                <PopupComponent
                    
                    popupTitle={
                        id
                            ? "User Details Updated"
                            : "User Details Saved"
                    }
                    userId={userId}
                    userFirstName={userFirstName}
                    userLastName={userLastName}
                    userMiddleName={userMiddleName}
                    userAge={userAge}
                    city={city}
                    setShowPopup={setShowPopup}
                />
            )}

            <div className="row">
                <div className="white-form-col">

                    <div className="g-col-title">
                        User Details
                    </div>

                    <form className="input-oneby-one">

                        {id && (
                            <fieldset className="pd_input_txt">
                                <label>User ID</label>

                                <input
                                    type="text"
                                    className="input_text"
                                    value={userId}
                                    disabled
                                />
                            </fieldset>
                        )}

                        <fieldset className="pd_input_txt">
                            <label>First Name</label>

                            <input
                                type="text"
                                className="input_text"
                                value={userFirstName}
                                onChange={(e) =>
                                    setUserFirstName(e.target.value)
                                }
                            />
                        </fieldset>

                        <fieldset className="pd_input_txt">
                            <label>Last Name</label>

                            <input
                                type="text"
                                className="input_text"
                                value={userLastName}
                                onChange={(e) =>
                                    setUserLastName(e.target.value)
                                }
                            />
                        </fieldset>

                        <fieldset className="pd_input_txt">
                            <label>Middle Name</label>

                            <input
                                type="text"
                                className="input_text"
                                value={userMiddleName}
                                onChange={(e) =>
                                    setUserMiddleName(e.target.value)
                                }
                            />
                        </fieldset>

                        <fieldset className="pd_input_txt">
                            <label>Age</label>

                            <input
                                type="number"
                                className="input_text"
                                value={userAge}
                                onChange={(e) =>
                                    setUserAge(e.target.value)
                                }
                            />
                        </fieldset>

                        
                        <fieldset className="pd_input_txt">
                           <Dropdown showDropDwon={true} city={city} setCity={setCity}/>

                        </fieldset>

                    
                    </form>

                    <button
                        className="save-coupon"
                        onClick={() => setShowPopup(true)}
                    >
                        {id ? "Update" : "Save"}
                    </button>

                </div>
            </div>
        </>
    );
};

export default CreateForm;