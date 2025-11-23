import { Navbar } from "../Navbar";

export default function NavbarExample() {
  return <Navbar onCreateNew={() => console.log("Create new book")} />;
}
