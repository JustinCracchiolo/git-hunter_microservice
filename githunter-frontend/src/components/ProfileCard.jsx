import "../styles/ProfileCard.css";
import { useNavigate } from "react-router-dom";

export default function ProfileCard({ profile }) {
  const navigate = useNavigate();

  const toHome = () => {
    navigate("/");
  };

  return (
    <section className="profile-card" aria-label="GitHub Profile">
      <div className="profile-card__top">
        <div className="card_left">
          <img
            src={profile.avatar_url}
            alt={`${profile.name || profile.login} avatar`}
            className="profile-card__avatar"
          />

          <div className="profile-card__identity">
            <h2 className="profile-card__name">{profile.name || profile.login}</h2>
            {profile.login && (
              <span className="profile-card__handle">@{profile.login}</span>
            )}
          </div>
        </div>

        <div className="card_right">
          <button type="button" className="profile-card__home-btn" onClick={toHome}>
            Home
          </button>
        </div>
      </div>

      {profile.bio && <p className="profile-card__bio">{profile.bio}</p>}

      <div className="profile-card__stats">
        <div className="profile-stat">
          <span className="profile-stat__value">{profile.followers}</span>
          <span className="profile-stat__label">Followers</span>
        </div>
        <div className="profile-stat">
          <span className="profile-stat__value">{profile.following}</span>
          <span className="profile-stat__label">Following</span>
        </div>
      </div>
    </section>
  );
}
