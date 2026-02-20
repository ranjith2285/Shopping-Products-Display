import React from "react";

const Header = () => {
  return (
    // <header className='html'>
    //     <p>HTML</p>
    //     <p>HTML</p>
    //     <p>HTML</p>
    //     <p>HTML</p>
    //     <p>HTML</p>
    //     <p>HTML</p>
    //     <p>HTML</p>
    //     <p>HTML</p>
    // </header>
    <header
      style={{
        height: "60px",
        width: "100vw",
        backgroundColor:"yellow",
        display: "flex",
        justifyItems: "center",
        alignItems: "center",
        justifyContent: "space-evenly",
        border: "5px solid green",
        color:"black"
      }}
    >
      <p className="text-[blue]">HTML</p>
      <p>C</p>
      <p>C++</p>
      <p>JAVA</p>
      <p>JAVA SCRIPT</p>
      <p>REACT</p>
      <p>CSS</p>
      <p>PYTHON</p>
    </header>
  );
};

export default Header;
