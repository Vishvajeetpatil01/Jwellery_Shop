import { Link } from "react-router-dom";
import { loadCategoryInfo } from "@/data/jewellery";

interface Props {
  metal: string;
  categoryKey: string;
}

const CategoryCard = ({ metal, categoryKey }: Props) => {
  const meta = (loadCategoryInfo() as any)[categoryKey];
  if (!meta) return null;

  return (
    <Link to={`/${metal}/${categoryKey}`} className="group block rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
      <div className="relative aspect-square overflow-hidden">
        <img src={meta.image} alt={meta.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
      </div>
      <div className="p-4">
        <h4 className="font-semibold text-lg">{meta.name}</h4>
        <p className="text-sm text-slate-600 mt-1">{meta.description}</p>
      </div>
    </Link>
  );
};

export default CategoryCard;
