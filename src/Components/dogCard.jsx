function DogCard({ dog, id }) {

  const img = `https://placedog.net/400/300?id=${id}`;

  return (

    <div className="card">

      <img src={img} alt={dog?.name} />

      <div className="card-body">

        <h3>{dog?.name}</h3>

      </div>

    </div>

  );
}

export default DogCard;