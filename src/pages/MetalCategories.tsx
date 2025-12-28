import { Link, useParams, Navigate } from "react-router-dom";
import { ArrowRight, Home } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { loadCategoryInfo } from "@/data/jewellery";

/**
 * METAL CATEGORIES PAGE
 * Flow: Home → [Gold/Silver] → **Category** → Items → Details
 * Routes: /gold or /silver
 */
const MetalCategories = () => {
  const { metal } = useParams<{ metal: string }>();
  
  // Validate metal type
  if (!metal || (metal !== "gold" && metal !== "silver")) {
    return <Navigate to="/" replace />;
  }

  const isGold = metal === "gold";
  const metalColor = isGold ? "amber" : "slate";
  const metalName = isGold ? "Gold" : "Silver";
  
  // Get all category keys (uses persisted metadata)
  const categories = Object.keys(loadCategoryInfo()) as Array<string>;

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600">
            <Link to="/" className="hover:text-slate-900 flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-medium capitalize">{metalName} Jewellery</span>
          </div>
        </div>
      </div>

      {/* Hero Section */}
      <section className={`py-20 bg-gradient-to-br ${isGold ? 'from-amber-50 to-yellow-50' : 'from-slate-100 to-slate-200'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className={`font-display text-5xl md:text-6xl mb-6 ${isGold ? 'text-amber-900' : 'text-slate-900'}`}>
              {metalName} Jewellery Collection
            </h1>
            <p className={`text-lg md:text-xl ${isGold ? 'text-amber-800' : 'text-slate-700'}`}>
              {isGold 
                ? "Explore our exquisite range of 22K pure gold jewelry, handcrafted with traditional techniques" 
                : "Discover stunning 925 sterling silver pieces, perfect for contemporary and bohemian styles"
              }
            </p>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="mb-12 text-center">
            <h2 className="font-display text-3xl md:text-4xl text-slate-900 mb-4">
              Browse by Category
            </h2>
            <p className="text-slate-600">
              Choose a category to view {metalName.toLowerCase()} jewelry items
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {categories.map((categoryKey, index) => {
              const category = loadCategoryInfo()[categoryKey];
              
              return (
                <Link
                  key={categoryKey}
                  to={`/${metal}/${categoryKey}`}
                  className="group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {/* Category Image */}
                  <div className="relative aspect-square overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    {/* Overlay */}
                    <div className={`absolute inset-0 bg-gradient-to-t ${isGold ? 'from-amber-900/80' : 'from-slate-900/80'} via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity`}></div>
                    
                    {/* Icon */}
                    <div className="absolute top-4 right-4 text-4xl">
                      {category.icon}
                    </div>
                  </div>

                  {/* Category Info */}
                  <div className="p-5">
                    <h3 className="font-display text-xl mb-2 text-slate-900 group-hover:text-${metalColor}-700 transition-colors">
                      {category.name}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">
                      {category.description}
                    </p>
                    <div className={`inline-flex items-center gap-2 text-sm font-medium ${isGold ? 'text-amber-700' : 'text-slate-700'} group-hover:gap-3 transition-all`}>
                      <span>View Collection</span>
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Hover Border Effect */}
                  <div className={`absolute inset-0 border-2 ${isGold ? 'border-amber-400' : 'border-slate-400'} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`}></div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Info Banner */}
      <section className={`py-12 ${isGold ? 'bg-amber-100' : 'bg-slate-200'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <p className={`text-lg ${isGold ? 'text-amber-900' : 'text-slate-900'}`}>
              💎 All our {metalName.toLowerCase()} jewelry is {isGold ? 'BIS hallmarked' : '925 sterling silver certified'} • 
              Handcrafted by master artisans • 
              Every piece comes with authenticity certificate
            </p>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default MetalCategories;
