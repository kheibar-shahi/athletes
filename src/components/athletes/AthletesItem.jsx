const AtheletesItem = ({ name, image, rank, title, profile }) => {
  return (
    <article className="athlete-item col-xs-12 col-sm-6 col-lg-3">
      <div className="athlete-image-wrapper">
        <img src={`/images/${image}`} alt={name} className="img" />
        <span className="athlete-rank">#{rank}</span>
      </div>
      <div className="athlete-body">
        <h2>{name}</h2>
        <p className="athlete-titles">
          <span>Major Titles</span>
          {title}
        </p>
        <h5>Description</h5>
        <p className="athlete-description">
          He is from {profile.country}, is {profile.height} cm tall and plays {profile.hand}.
        </p>
      </div>
    </article>
  );
};

export default AtheletesItem;