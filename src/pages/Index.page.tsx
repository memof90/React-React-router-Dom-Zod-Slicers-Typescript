import { useMemo } from "react";
import { useAppStore } from "../store/useAppStore";
import DrinkCard from "../components/DrinkCard";

const IndexPage = () => {
  const { drinks } = useAppStore((state) => state.drinks);

  const hasDrinks = useMemo(() => drinks.length, [drinks]);

  return (
    <>
      <h1 className="text-6xl font-extrabold">Recipes</h1>
      {hasDrinks ? (
        <div className="grid grid-cols-1 md:grid-cols-2 2xl:grid-cols-3 my-10 gap-10">
          {drinks.map((drink) => (
            <DrinkCard key={drink.idDrink} drink={drink} />
          ))}
        </div>
      ) : (
        <p className="my-10 text-center text-2xl">
          Don't exits results even use the form to search recipes!
        </p>
      )}
    </>
  );
};

export default IndexPage;
