import { useState } from "react";
import { Link, useParams, Navigate } from "react-router-dom";
import { Home, Phone, Share2, ZoomIn, X } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { loadCategoryInfo, shopInfo, JewelleryItem, loadJewelleryData } from "@/data/jewellery";
import { Button } from "@/components/ui/button";

/**
 * ITEM DETAILS PAGE
 * Flow: Home → Metal → Category → Items → **Details**
 * Routes: /gold/rings/GOLD-R-101
 */
const ItemDetails = () => {
  const { metal, category, itemId } = useParams<{ metal: string; category: string; itemId: string }>();
  const [imageZoom, setImageZoom] = useState(false);

  // Validation
  if (!metal || !category || !itemId || (metal !== "gold" && metal !== "silver")) {
    return <Navigate to="/" replace />;
  }

  const metalData = loadJewelleryData()[metal as "gold" | "silver"];
  const items = metalData[category as keyof typeof metalData] as JewelleryItem[] | undefined;
  const item = items?.find((i) => i.id === itemId);

  const categoriesMeta = loadCategoryInfo();
  if (!item || !categoriesMeta[category as keyof typeof categoriesMeta]) {
    return <Navigate to={`/${metal}/${category}`} replace />;
  }

  const categoryMeta = categoriesMeta[category as keyof typeof categoriesMeta];
  const isGold = metal === "gold";
  const metalName = isGold ? "Gold" : "Silver";

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: item.name,
        text: `Check out this ${metalName} ${categoryMeta.name}: ${item.name}`,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    }
  };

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
            <Link to={`/${metal}/${category}`} className="hover:text-slate-900">
              {categoryMeta.name}
            </Link>
            <span>/</span>
            <span className="text-slate-900 font-medium">{item.name}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="relative aspect-square rounded-3xl overflow-hidden bg-slate-100 group">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                {/* Zoom Button */}
                <button
                  onClick={() => setImageZoom(true)}
                  className="absolute bottom-4 right-4 p-3 rounded-full bg-white/90 backdrop-blur-sm shadow-lg hover:bg-white transition-all"
                >
                  <ZoomIn className="w-5 h-5" />
                </button>
              </div>
              
              {/* Trust badges removed */}
            </div>

            {/* Info Section */}
            <div className="space-y-6">
              {/* Item ID Badge */}
              <div className="inline-block px-4 py-2 rounded-lg bg-slate-100 text-slate-800 font-mono font-semibold text-sm">
                ID: {item.id}
              </div>

              {/* Title */}
              <h1 className="font-display text-4xl md:text-5xl text-slate-900">
                {item.name}
              </h1>

              {/* Metal & Category */}
              <div className="flex gap-3">
                <span className={`px-4 py-2 rounded-full text-sm font-semibold ${isGold ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-800'}`}>
                  {metalName}
                </span>
                <span className="px-4 py-2 rounded-full bg-slate-100 text-slate-800 text-sm font-semibold">
                  {categoryMeta.name}
                </span>
              </div>

              {/* Weight */}
              <div className="flex items-center gap-3 text-lg">
                <span className="text-slate-600">Approx. Weight:</span>
                <span className="font-semibold text-slate-900 text-2xl">⚖️ {item.weight}</span>
              </div>

              {/* Description */}
              <div className="border-t border-b border-slate-200 py-6">
                <h3 className="font-display text-xl mb-3 text-slate-900">Description</h3>
                <p className="text-slate-700 leading-relaxed">{item.description}</p>
              </div>

              {/* Additional Info */}
              <div className="bg-slate-50 rounded-2xl p-6 space-y-3">
                <h3 className="font-display text-lg text-slate-900 mb-4">Product Details</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {!item.hidePurity && (
                    <div>
                      <span className="text-slate-600">Metal Purity:</span>
                      <p className="font-semibold text-slate-900">{item.metalPurity || (isGold ? "22K Gold" : "925 Silver")}</p>
                    </div>
                  )}

                  {!item.hideCategory && (
                    <div>
                      <span className="text-slate-600">Category:</span>
                      <p className="font-semibold text-slate-900">{item.productCategory || categoryMeta.name}</p>
                    </div>
                  )}

                  {!item.hideType && (
                    <div>
                      <span className="text-slate-600">Type:</span>
                      <p className="font-semibold text-slate-900">{item.productType || '—'}</p>
                    </div>
                  )}

                  {!item.hideCertification && (
                    <div>
                      <span className="text-slate-600">Certification:</span>
                      <p className="font-semibold text-slate-900">{item.certification || '—'}</p>
                    </div>
                  )}
                </div>
                {/* Custom Sections */}
                {item.customSections && Object.keys(item.customSections).length > 0 && (
                  <div className="mt-4">
                    <h4 className="text-sm font-medium text-slate-700 mb-2">More Details</h4>
                    <div className="grid gap-3">
                      {Object.entries(item.customSections).map(([k, v]) => (
                        <div key={k} className="text-sm">
                          <div className="text-slate-600 text-xs">{k}</div>
                          <div className="font-medium text-slate-900">{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="space-y-3">
                <a href={`tel:${shopInfo.phone}`} className="block">
                  <Button className={`w-full py-6 text-lg ${isGold ? 'bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700' : 'bg-gradient-to-r from-slate-600 to-slate-700 hover:from-slate-700 hover:to-slate-800'} text-white shadow-xl`}>
                    <Phone className="w-5 h-5" />
                    Call {shopInfo.phone} to Buy
                  </Button>
                </a>

                <a href={`https://wa.me/${shopInfo.whatsapp}?text=Hi! I'm interested in ${item.name} (ID: ${item.id})`} target="_blank" rel="noopener noreferrer" className="block">
                  <Button variant="outline" size="lg" className="w-full py-6 text-lg border-2 border-green-600 text-green-700 hover:bg-green-50">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    WhatsApp Inquiry
                  </Button>
                </a>

                <Button variant="outline" size="lg" onClick={handleShare} className="w-full py-6">
                  <Share2 className="w-5 h-5" />
                  Share Item
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Zoom Modal */}
      {imageZoom && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4" onClick={() => setImageZoom(false)}>
          <button className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white">
            <X className="w-6 h-6" />
          </button>
          <img
            src={item.image}
            alt={item.name}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}

      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-white border-t shadow-2xl lg:hidden z-30">
        <a href={`tel:${shopInfo.phone}`} className="block">
          <Button className={`w-full py-4 ${isGold ? 'bg-gradient-to-r from-amber-600 to-yellow-600' : 'bg-gradient-to-r from-slate-600 to-slate-700'} text-white`}>
            <Phone className="w-5 h-5" />
            Call to Buy Now
          </Button>
        </a>
      </div>
    </Layout>
  );
};

export default ItemDetails;
