import PropTypes from 'prop-types';
import NoteTaker from './NoteTaker';
const Project = ({ title, image, description, appLink, repoLink }) => {
  return (
    <div className="project-item">
      <h3>{title}</h3>
      {title === 'Note Taker App' ? (
        <NoteTaker />
      ) : (
        <img src={image} alt={`${title} screenshot`} />
      )}
      <p>{description}</p>
        <p> <a href={appLink} target="_blank" rel="noopener noreferrer">
          Live App
        </a>{' '}
        |{' '}
        <a href={repoLink} target="_blank" rel="noopener noreferrer">
          GitHub Repo
        </a>
      </p>
    </div>
  );
};
Project.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string,
  description: PropTypes.string.isRequired,
  appLink: PropTypes.string.isRequired,
  repoLink: PropTypes.string.isRequired,
};
export default Project;
