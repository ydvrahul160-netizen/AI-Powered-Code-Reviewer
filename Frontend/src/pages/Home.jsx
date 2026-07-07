import React from "react";

import Navbar from "../components/Navbar";
import LR from "../components/LR";
import HowItWorks from "./HowItWork";
import Notepad from "./TempNoteBook";

const home = () => {
  return (
    <div>
      <Navbar />
      <LR />
    </div>
  );
};

export default home;
