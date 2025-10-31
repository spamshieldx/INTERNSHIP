import { Link } from "react-router-dom";

function Header() {
  return (
    <nav>
      <Link to="/signup">Sign Up</Link>
      <Link to="/inbox">Inbox</Link>
      <Link to="/spam">Spam</Link>
    </nav>
  );
}

export default Header;
