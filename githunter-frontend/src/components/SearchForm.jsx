import { useState } from "react";
import "../styles/searchform.css";

/* 
Takes in input from the user and returns the username back to the 
home page so proper search can begin
*/

export default function SearchForm({ onSearch }) {
  const [username, setUsername] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    onSearch(username);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Enter GitHub username..."
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button type="submit">Analyze</button>
    </form>
  );
}
