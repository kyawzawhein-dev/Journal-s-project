import { useState } from "react";
import "./App.css";
import "./index.css";
import data from "./data";
import Header from "./components/header";
import Entry from "./components/Entry";

function App() {
  const entryElements = data.map((entry) => {
    return (
      <Entry
        key = {entry.id} 
        {...entry}
        //entry = {entry}
      />
    );
  });

  return (
    <>
      <Header></Header>
      <main className="container">{entryElements}</main>
    </>
  );
}

export default App;
