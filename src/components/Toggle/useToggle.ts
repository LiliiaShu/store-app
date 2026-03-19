import { useState } from "react";

interface UseToggleReturn {
  toggle: boolean;
  handleOn: () => void;
  handleOff: () => void;
  handleToggle: () => void;
}
export default function useToggle(
  initialValue: boolean = false,
): UseToggleReturn {
  const [toggle, setToggle] = useState<boolean>(initialValue);

  function handleOn() {
    setToggle(true);
  }
  function handleOff() {
    setToggle(false);
  }
  function handleToggle() {
    setToggle((prev) => !prev);
  }
  return {toggle, handleOff, handleOn, handleToggle };
}
