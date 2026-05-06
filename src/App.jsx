import { useState, useEffect } from 'react'


function App() {
  const [data, setData] = useState({});
  const [error, setError] = useState('');
  const [isLoading, setIsloading] = useState(false)
  const url = 'https://api.freeapi.app/api/v1/public/meals';
  const options = { method: 'GET', headers: { accept: 'application/json' ,'Access-Control-Allow-Origin': '*'} };
  console.log('sakshiiiiiiiiiiiii')
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsloading(true);
        const res = await fetch(url,options);
        const data = await res.json();
        console.log("API DATA:", data);
        setData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setIsloading(false);
      }
    };

    fetchData();
  }, []);
  if(isLoading){
    return(
      <div className='flex justify-center items-center text-4xl text-white'>
          <p>Loading...</p>
      </div>
    )
  }
  if(error){
    return(
      <div className='flex justify-center items-center text-4xl text-red'>
          <p>{error.message}</p>
      </div>
    )

  }
 const meals=data?.data?.data||[];

  return (
    <>
    <header className="flex justify-center items-center text-4xl text-green-700 font-bold py-6">
  Meals Recipe Interface
</header>

<div className="m-6 flex flex-col gap-6">
  {meals?.map((meal, index) => {

    // ✅ loop for ingredients
    const ingredients = [];
    for (let i = 1; i <= 20; i++) {
      const ing = meal[`strIngredient${i}`];
      const meas = meal[`strMeasure${i}`];

      if (ing && ing.trim() !== "") {
        ingredients.push({ ing, meas });
      }
    }

    return (
      <div
        key={index}
        className="flex flex-col bg-white border border-green-200 rounded-2xl shadow-md p-5 gap-5 hover:shadow-lg transition"
      >

        
        <div className="flex flex-col items-center text-center">
          <p className="text-2xl font-bold text-green-700">
            {meal.strMeal}
          </p>
          <p className="text-sm text-gray-500">
            {meal.strCategory} • {meal.strArea}
          </p>
        </div>

        
        <div className="flex flex-col md:flex-row gap-6">

          
          <div className="flex flex-col gap-2 bg-green-50 p-4 rounded-lg text-sm text-gray-700 w-full">
            <div className="font-semibold text-green-700 mb-2">
              Ingredients → Measure
            </div>

            {ingredients.map((item, i) => (
              <div key={i} className="flex gap-2">
                <p>{item.ing}</p>
                <p>-</p>
                <p>{item.meas}</p>
              </div>
            ))}
          </div>

          
          <div className="w-full">
            <p className="text-lg font-semibold text-green-700 mb-2">
              Instructions
            </p>
            <p className="text-sm text-gray-700 leading-relaxed max-h-52 overflow-y-auto pr-2">
              {meal.strInstructions}
            </p>
          </div>
        </div>

        
        <div className="flex justify-center">
          <a
            href={meal.strSource}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-600 text-white px-5 py-2 rounded-lg font-medium hover:bg-green-700 transition"
          >
            View Full Recipe
          </a>
        </div>

      </div>
    );
  })}
</div>
    </>
  )
}

export default App
