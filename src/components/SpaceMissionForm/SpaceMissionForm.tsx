import { useState } from "react";

export default function SpaceMissionForm() {
  const [nameAstronaut, SetNameAstronaut] = useState<string>("");
  const [planet, SetPlanet] = useState<string>("Mars");
  return (
    <div>
      <div>
        <input
          type="text"
          placeholder="Enter astronaut name"
          value={nameAstronaut}
          onChange={(e) => SetNameAstronaut(String(e.target.value))}
        />
      </div>

      <select
        value={planet}
        onChange={(e) => SetPlanet(String(e.target.value))}
      >
        <option value="Mars">Mars</option>
        <option value="Venus">Venus</option>
        <option value="Jupiter">Jupiter</option>
        <option value="Saturn">Saturn</option>
      </select>

      {nameAstronaut.trim() ? (
        <div>
          <p>
            Astronaut {nameAstronaut} is headed to {planet}!
          </p>
        </div>
      ) : (
        <p>Please enter your name to begin your mission.</p>
      )}
    </div>
  );
}
