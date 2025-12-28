import { Link } from "react-router-dom";
import { Phone, Sparkles, Shield, Award, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import Layout from "@/components/layout/Layout";
import { shopInfo } from "@/data/jewellery";

/**
 * HOME PAGE - Metal Type Selection
 * Flow: Home → [Gold/Silver] → Category → Items → Details
 */
const Index = () => {
  return (
    <Layout>
      {/* Luxury Hero Banner */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-amber-50 via-white to-slate-50">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-20 left-10 w-72 h-72 bg-amber-400/30 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-slate-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1s" }} />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-amber-300/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2s" }} />
        </div>

        {/* Main Content */}
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-amber-400/50 bg-amber-50/80 backdrop-blur-sm animate-fade-in-up">
              <Sparkles className="w-5 h-5 text-amber-600" />
              <span className="text-sm font-medium text-amber-900">Handcrafted Excellence Since 1985</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-tight animate-fade-in-up animation-delay-100">
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-600">
                {shopInfo.name}
              </span>
            </h1>

            {/* Tagline */}
            <p className="text-xl md:text-2xl text-slate-700 font-medium max-w-2xl mx-auto animate-fade-in-up animation-delay-200">
              {shopInfo.tagline}
            </p>

            {/* Quick Contact */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up animation-delay-300">
              <a href={`tel:${shopInfo.phone}`}>
                <Button variant="default" size="lg" className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-xl">
                  <Phone className="w-5 h-5" />
                  Call {shopInfo.phone}
                </Button>
              </a>
              <a href={`https://wa.me/${shopInfo.whatsapp}`} target="_blank" rel="noopener noreferrer">
                <Button variant="outline" size="lg" className="border-2 border-green-600 text-green-700 hover:bg-green-50">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  WhatsApp Us
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-amber-600/50 flex items-start justify-center p-2">
            <div className="w-1 h-2 rounded-full bg-amber-600 animate-pulse" />
          </div>
        </div>
      </section>

      {/* Metal Type Selection - MAIN CTA */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl md:text-5xl text-slate-900 mb-4">
              Choose Your Metal
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Discover our exquisite collection of handcrafted jewelry in pure gold and sterling silver
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {/* GOLD CARD */}
            <Link 
              to="/gold" 
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl hover:shadow-amber-500/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600"></div>
              
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center p-8 text-white">
                <Crown className="w-24 h-24 mb-6 drop-shadow-lg animate-float" />
                <h3 className="font-display text-5xl mb-4 drop-shadow-md">Gold</h3>
                <p className="text-xl mb-2 text-amber-100">22K Pure Gold</p>
                <p className="text-center text-amber-50 mb-8">
                  Timeless elegance • Traditional designs • Bridal collection
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 group-hover:bg-white/30 transition-all">
                  <span className="font-medium">Explore Gold Jewelry</span>
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </div>
            </Link>

            {/* SILVER CARD */}
            <Link 
              to="/silver" 
              className="group relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl hover:shadow-slate-500/50 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-slate-300 via-slate-400 to-slate-500"></div>
              
              {/* Pattern Overlay */}
              <div className="absolute inset-0 opacity-10">
                <div className="absolute inset-0" style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`
                }}></div>
              </div>

              {/* Content */}
              <div className="relative h-full flex flex-col items-center justify-center p-8 text-white">
                <div className="relative">
                  <svg className="w-24 h-24 mb-6 drop-shadow-lg animate-float" fill="currentColor" viewBox="0 0 24 24" style={{ animationDelay: "0.5s" }}>
                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path>
                  </svg>
                </div>
                <h3 className="font-display text-5xl mb-4 drop-shadow-md">Silver</h3>
                <p className="text-xl mb-2 text-slate-100">925 Sterling Silver</p>
                <p className="text-center text-slate-50 mb-8">
                  Contemporary style • Oxidized finish • Bohemian designs
                </p>
                <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 group-hover:bg-white/30 transition-all">
                  <span className="font-medium">Explore Silver Jewelry</span>
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                </div>
              </div>

              {/* Shine Effect */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Trust Indicators */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { 
                icon: Shield, 
                title: "BIS Hallmarked", 
                desc: "100% certified purity guarantee",
                color: "text-blue-600"
              },
              { 
                icon: Award, 
                title: "38+ Years Legacy", 
                desc: "Trusted by generations",
                color: "text-amber-600"
              },
              { 
                icon: Sparkles, 
                title: "Handcrafted", 
                desc: "Each piece is unique & authentic",
                color: "text-purple-600"
              },
            ].map((feature, index) => (
              <div 
                key={feature.title}
                className="flex flex-col items-center text-center p-8 rounded-2xl bg-white shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`p-4 rounded-full bg-slate-100 mb-4 ${feature.color}`}>
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="font-display text-xl text-slate-900 mb-2">{feature.title}</h3>
                <p className="text-slate-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Order CTA */}
      <section className="py-20 bg-gradient-to-br from-amber-50 to-slate-100 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-64 h-64 bg-amber-400 rounded-full blur-3xl"></div>
          <div className="absolute bottom-10 left-10 w-64 h-64 bg-slate-400 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-8">
            <h2 className="font-display text-4xl md:text-5xl text-slate-900">
              Have a Custom Design in Mind?
            </h2>
            <p className="text-lg text-slate-700">
              Our master craftsmen can bring your vision to life. Create personalized jewelry that tells your unique story.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link to="/custom-order">
                <Button variant="default" size="lg" className="bg-gradient-to-r from-amber-600 to-yellow-600 hover:from-amber-700 hover:to-yellow-700 text-white shadow-xl">
                  <Sparkles className="w-5 h-5" />
                  Order Custom Jewelry
                </Button>
              </Link>
              <a href={`tel:${shopInfo.phone}`}>
                <Button variant="outline" size="lg" className="border-2">
                  <Phone className="w-5 h-5" />
                  Speak to Expert
                </Button>
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Index;
