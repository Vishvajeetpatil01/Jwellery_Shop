import { Link } from "react-router-dom";

interface Crumb {
  label: string;
  to?: string;
}

interface Props {
  crumbs: Crumb[];
}

const Breadcrumb = ({ crumbs }: Props) => {
  return (
    <nav className="text-sm text-slate-600">
      <div className="flex items-center gap-2 flex-wrap">
        {crumbs.map((c, i) => (
          <span key={i} className="flex items-center gap-2">
            {c.to ? (
              <Link to={c.to} className="hover:text-slate-900">{c.label}</Link>
            ) : (
              <span className="text-slate-900 font-medium">{c.label}</span>
            )}
            {i < crumbs.length - 1 && <span>/</span>}
          </span>
        ))}
      </div>
    </nav>
  );
};

export default Breadcrumb;
