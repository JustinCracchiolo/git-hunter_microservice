import "../styles/RepoList.css";

export default function RepoList({ repos }) {
  return (
    <section className="repo-card" aria-label="Repositories">
      <div className="repo-card__header">
        <h3 className="repo-card__title">Repositories</h3>
        <span className="repo-card__count">{repos.length}</span>
      </div>

      <ul className="repo-list">
        {repos.map((repo) => (
          <li key={repo.id} className="repo-list__item">
            <a
              href={repo.html_url}
              target="_blank"
              rel="noreferrer"
              className="repo-list__link"
            >
              <span className="repo-list__name">{repo.name}</span>
              <span className="repo-list__arrow" aria-hidden="true">↗</span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
