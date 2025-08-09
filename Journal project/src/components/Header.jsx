import globeLogo from "../assets/globe.jpeg";

export default function Header() {
  return(
    <header>
      <img src={globeLogo} alt="Globe"></img>
      <h1>My Travel's Journal</h1>
    </header>
  );
}
