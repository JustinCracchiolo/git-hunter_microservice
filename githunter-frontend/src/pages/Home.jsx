import SearchForm from "../components/SearchForm";
import { useNavigate } from "react-router-dom";
import "../styles/home.css"

/* 
Home page is where you can search for a GitHub username
*/

export default function Home() {
  
  const navigate = useNavigate();

  /* Go to Results.jsx page */
  const handleSearch = (username) => {
    navigate(`/results?user=${username}`);
  };

  return (
    <div className = "home-page">
      <h1>GitHunter</h1>
      <p>Enter a GitHub username to analyze the profile</p>
      <SearchForm onSearch={handleSearch} />
    </div>
  );
}
