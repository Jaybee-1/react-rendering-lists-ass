

function FruitsList() {
    const fruits = ["Apple", "Banana", "Orange", "Grape", "Watermelon", "Lemon", "Pineapple", "Mango", "Strawberry"];
  


  return (
    <>
     <div>
      <h3>Fruits List</h3>
        <ul>
            {fruits.map((fruit, index) => (
                <li key={index}>
                    {fruit}
                </li>
            ))}
        </ul>
        </div>
    </>
  )
}

export default FruitsList