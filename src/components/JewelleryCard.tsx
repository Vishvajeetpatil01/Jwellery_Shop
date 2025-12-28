import { Link } from "react-router-dom";
import { shopInfo } from "@/data/jewellery";

interface Props {
  metal: string;
  category: string;
  item: any;
}

const JewelleryCard = ({ metal, category, item }: Props) => {
  const isGold = metal === "gold";

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
      <Link to={`/${metal}/${category}/${item.id}`}>
        <div className="relative aspect-square bg-slate-100">
          <img src={item.image} alt={item.name} loading="lazy" className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
          <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 font-mono text-xs">{item.id}</div>
        </div>
      </Link>
      <div className="p-4">
        <h5 className="font-medium text-lg line-clamp-1">{item.name}</h5>
        <div className={`inline-block mt-2 px-3 py-1 rounded-full text-sm ${isGold ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-800'}`}>⚖️ {item.weight}</div>
        <p className="text-sm text-slate-600 mt-2 line-clamp-2">{item.description}</p>

        <a href={`tel:${shopInfo.phone}`} className="block mt-4">
          <button className={`w-full py-2 rounded-lg text-white ${isGold ? 'bg-amber-600' : 'bg-slate-600'}`}>Call to Buy</button>
        </a>
      </div>
    </div>
  );
};

export default JewelleryCard;
