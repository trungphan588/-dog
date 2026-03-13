import { useEffect, useState } from "react";
import DogCard from "../Components/dogCard";

function DogList() {

  const [dogs, setDogs] = useState([]);

  useEffect(() => {

    fetch("https://dogapi.dog/api/v2/breeds")
      .then(res => res.json())
      .then(data => {
        setDogs(data.data);
      });

  }, []);

  return (

    <div className="container">

      {dogs.map((dog) => (
        <DogCard
          key={dog.id}
          dog={dog.attributes}
          id={dog.id}
        />
      ))}

    </div>

  );
}

export default DogList;