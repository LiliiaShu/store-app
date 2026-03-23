import useToggle from "../../hooks/useToggle";

interface Props {
  value: boolean;
}
export default function Toggle({ value }: Props) {
  const heading = "Toggle";
  const { toggle, handleToggle } = useToggle(value);
  return (
    <div>
      <h2>{heading}</h2>
      <button onClick={handleToggle}>{toggle ? "On" : "Off"}</button>
    </div>
  );
}
