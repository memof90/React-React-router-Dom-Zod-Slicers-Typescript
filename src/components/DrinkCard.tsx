import { useAppStore } from "../store/useAppStore";
import type { Drink } from "../types";

type DrinkCardProps = {
  drink: Drink;
};

const DrinkCard = ({ drink }: DrinkCardProps) => {

  const selectRecipe = useAppStore((state) => state.selectRecipe)

  return (
    <div className="border-none shadow-lg">
      <div className="overflow-hidden">
        <img className="hover:scale-90 transition-transform hover:rotate-2" src={drink.strDrinkThumb} alt={drink.strDrink} />
      </div>
      <div className="p-5">
        <h2 className="text-2xl truncate font-black">{drink.strDrink}</h2>
        <button
          type="button"
          className="bg-orange-400 hover:bg-orange-500 mt-5 w-full p-3 font-bold text-white text-lg"
          onClick={() => selectRecipe(drink.idDrink)}
        > show recipes</button>
      </div>
    </div>
  );
};

export default DrinkCard;
