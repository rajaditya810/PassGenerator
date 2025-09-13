import { left } from "@popperjs/core";
import { useState, useCallback, useEffect } from "react";

function App() {
  const [length, setLength] = useState(8);
  const [number, numberAllowed] = useState(false);
  const [char, charAllowed] = useState(false);
  const [password, setPassword] = useState("");

  const PasswordGenerator = useCallback(() => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    if (number) str += "0123456789";
    if (char) str += "!@#$%^&*()_-=+~";

    for (let i = 1; i <= length; i++) {
      let characters = Math.floor(Math.random() * str.length + 1);
      pass += str.charAt(characters);
    }
    setPassword(pass);
  }, [length, number, char, setPassword]);

  useEffect(()=>{PasswordGenerator()}, [length, number, char,PasswordGenerator])

  return (
    <div className="vw-100 vh-100" style={{ backgroundColor: "#000" }}>
      <div className="text-primary text-center  bg-dark">
        <h1 className="p-2">Password Generator</h1>
      </div>
      <div
        className="mt-5 mx-auto p-3 bg-success-subtle border border-dark rounded-2"
        style={{ width: "700px", height: "200px" }}
      >
        <div className="header ">
          <h1 className="fs-3 text-black">
            Hey there, Generate your password here...
          </h1>
        </div>
        <br />
        <div className="input_text d-flex justify-content-center">
          <input
            type="text"
            placeholder="Your Password"
            className="fs-6 p-3 border border-none rounded-start-3"
            style={{ height: "50px", width: "400px" }}
            value={password}
            readOnly
          />
          <button
            className="border-none rounded-end-3 px-4"
            style={{ backgroundColor: "#FF7A30" }}
          >
            Copy
          </button>
        </div>

        <div className="" >
          <input
            className="m-3 border border none"
            type="range"
            min="8"
            max="100"
            value={length}
            onChange={(e) => {
              setLength(e.target.value);
            }}
          ></input>
          <label>Length : {length}</label>
          <input
            className="m-3 p-3 text-dark "
            type="checkbox"
            defaultChecked= {number}
            onChange={() => numberAllowed(prev => !prev)}
            name="Numbers"
            id=""
          />
          <label>Numbers</label>
          <input
            className="m-3 p-3 text-dark "
            type="checkbox"
            defaultChecked={char}
            onChange={() => charAllowed(prev => !prev)}
            name="Characters"
            id=""
          />
          <label>Characters</label>
        </div>
      </div>
    </div>
  );
}
export default App;
