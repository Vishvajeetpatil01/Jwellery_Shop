import { useState, useMemo } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Home, Phone, Search, SlidersHorizontal } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { loadCategoryInfo, shopInfo, JewelleryItem, loadJewelleryData } from "@/data/jewellery";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

/**
 * CATEGORY ITEMS PAGE
 * Flow: Home → Metal → Category → **Items** → Details
 * Routes: /gold/rings, /silver/necklaces, etc.
 */
const CategoryItems = () => {
  const { metal, category } = useParams<{ metal: string; category: string }>();
  const [searchTerm, setSearchTerm] = useState("");
  const [minWeight, setMinWeight] = useState("");
  const [maxWeight, setMaxWeight] = useState("");

  // Validation
  if (!metal || !category || (metal !== "gold" && metal !== "silver")) {
    return <Navigate to="/" replace />;
  }

  const metalData = loadJewelleryData()[metal as "gold" | "silver"];
  const items = metalData[category as keyof typeof metalData] as JewelleryItem[] | undefined;

  const categoriesMeta = loadCategoryInfo();
  if (!items || !categoriesMeta[category as keyof typeof categoriesMeta]) {
    return <Navigate to={`/${metal}`} replace />;
  }

  const categoryMeta = categoriesMeta[category as keyof typeof categoriesMeta];
  const isGold = metal === "gold";
  const metalName = isGold ? "Gold" : "Silver";

  // Filtering logic
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      const matchesSearch =
        item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        item.id.toLowerCase().includes(searchTerm.toLowerCase());

      const itemWeight = parseFloat(item.weight.replace("g", ""));
      const min = minWeight ? parseFloat(minWeight) : 0;
      const max = maxWeight ? parseFloat(maxWeight) : Infinity;
      const matchesWeight = itemWeight >= min && itemWeight <= max;

      return matchesSearch && matchesWeight;
    });
  }, [items, searchTerm, minWeight, maxWeight]);

  return (
    <Layout>
      {/* Breadcrumb */}
      <div className="bg-slate-50 border-b sticky top-0 z-40 backdrop-blur-sm bg-slate-50/95">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 text-sm text-slate-600 flex-wrap">
            <Link to="/" className="hover:text-slate-900 flex items-center gap-1">
              <Home className="w-4 h-4" />
              Home
            </Link>
            <span>/</span>
            <Link to={`/${metal}`} className="hover:text-slate-900 capitalize">
              {metalName}
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{categoryMeta.name}</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <section className={`py-12 ${isGold ? 'bg-gradient-to-r from-amber-50 to-yellow-50' : 'bg-gradient-to-r from-slate-100 to-slate-200'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="text-6xl mb-4">{categoryMeta.icon}</div>
            <h1 className={`font-display text-4xl md:text-5xl mb-4 ${isGold ? 'text-amber-900' : 'text-slate-900'}`}>
              {metalName} {categoryMeta.name}
            </h1>
            <p className={`text-lg ${isGold ? 'text-amber-800' : 'text-slate-700'}`}>
              {categoryMeta.description}
            </p>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="py-6 bg-white border-b sticky top-[57px] z-30 shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center max-w-5xl mx-auto">
            {/* Search */}
            <div className="relative flex-1 w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                type="text"
                placeholder="Search by name or ID..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Weight Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <SlidersHorizontal className="w-5 h-5 text-slate-600" />
              <Input
                type="number"
                placeholder="Min (g)"
                value={minWeight}
                onChange={(e) => setMinWeight(e.target.value)}
                className="w-24"
              />
              <span className="text-slate-600">-</span>
              <Input
                type="number"
                placeholder="Max (g)"
                value={maxWeight}
                onChange={(e) => setMaxWeight(e.target.value)}
                className="w-24"
              />
            </div>

            {/* Clear Filters */}
            {(searchTerm || minWeight || maxWeight) && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchTerm("");
                  setMinWeight("");
                  setMaxWeight("");
                }}
              >
                Clear
              </Button>
            )}
          </div>

          <p className="text-sm text-slate-600 mt-4 text-center">
            Showing {filteredItems.length} of {items.length} items
          </p>
        </div>
      </section>

      {/* Items Grid */}
      <section className="py-12 bg-slate-50 min-h-screen">
        <div className="container mx-auto px-4">
          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 max-w-7xl mx-auto">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
                  style={{ animationDelay: `${index * 30}ms` }}
                >
                  {/* Item Image */}
                  <Link to={`/${metal}/${category}/${item.id}`}>
                    <div className="relative aspect-square overflow-hidden bg-slate-100">
                      <img
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      {/* ID Badge */}
                      <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 backdrop-blur-sm text-xs font-mono font-semibold text-slate-700">
                        {item.id}
                      </div>
                    </div>
                  </Link>

                  {/* Item Info */}
                  <div className="p-5">
                    <Link to={`/${metal}/${category}/${item.id}`}>
                      <h3 className="font-display text-lg mb-2 text-slate-900 group-hover:text-amber-700 transition-colors line-clamp-1">
                        {item.name}
                      </h3>
                    </Link>
                    
                    <div className={`inline-block px-3 py-1 rounded-full text-sm font-semibold mb-3 ${isGold ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-800'}`}>
                      ⚖️ {item.weight}
                    </div>

                    <p className="text-sm text-slate-600 mb-4 line-clamp-2">
                      {item.description}
                    </p>

                    {/* CTA Button */}
                    <a href={`tel:${shopInfo.phone}`} className="block">
                      <Button className={`w-full ${isGold ? 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700' : 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800'} text-white`}>
                        <Phone className="w-4 h-4" />
                        Call to Buy
                      </Button>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-display text-slate-900 mb-2">No items found</h3>
              <p className="text-slate-600 mb-6">
                Try adjusting your search or filter criteria
              </p>
              <Button
                variant="outline"
                onClick={() => {
                  setSearchTerm("");
                  setMinWeight("");
                  setMaxWeight("");
                }}
              >
                Clear All Filters
              </Button>
            </div>
          )}
        </div>
      </section>

      {/* Contact CTA */}
      <section className={`py-12 ${isGold ? 'bg-amber-100' : 'bg-slate-200'}`}>
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className={`text-2xl font-display mb-4 ${isGold ? 'text-amber-900' : 'text-slate-900'}`}>
              Can't find what you're looking for?
            </h3>
            <p className={`mb-6 ${isGold ? 'text-amber-800' : 'text-slate-800'}`}>
              Call us directly or place a custom order with your specific requirements
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${shopInfo.phone}`}>
                <Button size="lg" className={isGold ? 'bg-amber-700 hover:bg-amber-800' : 'bg-slate-700 hover:bg-slate-800'}>
                  <Phone className="w-5 h-5" />
                  Call Now
                </Button>
              </a>
              <Link to="/custom-order">
                <Button variant="outline" size="lg">
                  Custom Order
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default CategoryItems;
