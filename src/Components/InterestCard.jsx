function InterestCard() {
  const interest = "I like to collect pokemon cards.";
  const description = "I enjoy finding rare cards and building my collection.";
  const rating = "5/5";

  return (
    <div className="card">
      <h3>{interest}</h3>
      <p>{description}</p>
      <p>Rating: {rating}</p>
    </div>
  );
}

export default InterestCard;