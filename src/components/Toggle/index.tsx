import useToggle from "./useToggle";


export default function Toggle() {
const heading = "Toggle";
const {toggle, handleToggle} = useToggle(false);
return (
    <div>
        <h2>{heading}</h2>
        <button onClick={handleToggle}>
            {toggle ? "On" : "Off"}
        </button>
    </div>
);
}
