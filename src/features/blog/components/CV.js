function CV({ cv, version, canEdit, onEdit }) {
  return (
    <li className="cv__item">
      <div className="cv__icon" />
      <div className="cv__info">
        <h3 className="cv__role">{cv.title}</h3>
        <p className="cv__version">{version}</p>
        <div className="cv__actions">
          <a
            className="cv__download-button"
            href={cv.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Download
          </a>
          {canEdit && (
            <div className="cv__tools">
              <button
                className="blog-edit-btn"
                type="button"
                aria-label={`Edit ${cv.title}`}
                onClick={() => onEdit(cv)}
              />
            </div>
          )}
        </div>
      </div>
    </li>
  );
}

export default CV;
