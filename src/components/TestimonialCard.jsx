function TestimonialCard({ image, name, text }) {
  return (
    <div className="card">
      <div className="user">
        <img src={image} alt={name} />
        <div>
          <h3>{name}</h3>
          <p className="verified">Verified Buyer</p>
        </div>
      </div>
      <p className="review">“ {text} ”</p>
    </div>
  );
}

export default TestimonialCard;
