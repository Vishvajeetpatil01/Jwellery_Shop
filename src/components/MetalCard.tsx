import { Link } from "react-router-dom";

interface Props {
  metal: "gold" | "silver";
  title: string;
  description?: string;
  image?: string;
}

const MetalCard = ({ metal, title, description, image }: Props) => {
  const isGold = metal === "gold";

  return (
    <Link to={`/${metal}`} className={`group block rounded-2xl overflow-hidden shadow-lg transition-transform hover:-translate-y-2`}>
      <div className={`relative aspect-[4/5] ${isGold ? 'bg-gradient-to-br from-amber-400 to-amber-600' : 'bg-gradient-to-br from-slate-300 to-slate-500'}`}>
        {image && (
          <img src={image} alt={title} className="w-full h-full object-cover opacity-30" />
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-white">
          <h3 className="text-4xl font-semibold">{title}</h3>
          {description && <p className="mt-2 text-sm opacity-90 text-center">{description}</p>}
        </div>
      </div>
    </Link>
  );
};

export default MetalCard;
