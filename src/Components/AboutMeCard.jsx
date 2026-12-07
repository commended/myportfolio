function AboutMeCard() {
  const name = "August";
  const bio = "I like to code and create things!";
  const funFact = "I'm excited for college.";

  return (
    <div className="card">
      <h3>{name}</h3>
      <p>{bio}</p>
      <p>Fun fact: {funFact}</p>
    </div>
  );
}

export default AboutMeCard;