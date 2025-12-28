import { useState, ChangeEvent, FormEvent } from "react";
import { Link } from "react-router-dom";
import { Home, Upload, CheckCircle2, Phone } from "lucide-react";
import Layout from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { shopInfo, addCustomOrder } from "@/data/jewellery";

/**
 * CUSTOM ORDER PAGE
 * Route: /custom-order
 */
const CustomOrder = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    description: "",
    minWeight: "",
    maxWeight: "",
  });
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleImageUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // Persist custom order to localStorage so admin can view it
    try {
      addCustomOrder({
        id: `ORDER-${Date.now()}`,
        name: formData.name,
        mobile: formData.mobile,
        description: formData.description,
        minWeight: formData.minWeight,
        maxWeight: formData.maxWeight,
        image: imagePreview,
      });
    } catch (err) {
      console.error(err);
    }

    setSubmitted(true);
    
    // Reset after 5 seconds
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        mobile: "",
        description: "",
        minWeight: "",
        maxWeight: "",
      });
      setImagePreview(null);
    }, 5000);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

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
            <span className="text-slate-900 font-medium">Custom Order</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="text-6xl mb-6">✨</div>
            <h1 className="font-display text-4xl md:text-5xl mb-6 text-slate-900">
              Order Custom Jewellery
            </h1>
            <p className="text-lg text-slate-700">
              Share your design ideas and specifications. Our master craftsmen will create a unique piece just for you.
            </p>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Your Name <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    className="text-lg py-6"
                  />
                </div>

                {/* Mobile */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <Input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="+91 XXXXXXXXXX"
                    required
                    pattern="[0-9+]{10,15}"
                    className="text-lg py-6"
                  />
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Jewellery Description <span className="text-red-500">*</span>
                  </label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Describe your desired jewelry design, style, and any specific details..."
                    required
                    rows={5}
                    className="text-lg"
                  />
                  <p className="text-sm text-slate-500 mt-2">
                    Include details like type (ring, necklace, etc.), design preferences, stone settings, etc.
                  </p>
                </div>

                {/* Weight Range */}
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Min Weight (grams) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      name="minWeight"
                      value={formData.minWeight}
                      onChange={handleChange}
                      placeholder="e.g., 5"
                      required
                      min="1"
                      className="text-lg py-6"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-900 mb-2">
                      Max Weight (grams) <span className="text-red-500">*</span>
                    </label>
                    <Input
                      type="number"
                      name="maxWeight"
                      value={formData.maxWeight}
                      onChange={handleChange}
                      placeholder="e.g., 10"
                      required
                      min="1"
                      className="text-lg py-6"
                    />
                  </div>
                </div>

                {/* Image Upload */}
                <div>
                  <label className="block text-sm font-semibold text-slate-900 mb-2">
                    Upload Reference Image (Optional)
                  </label>
                  <div className="border-2 border-dashed border-slate-300 rounded-2xl p-8 text-center hover:border-amber-400 transition-colors">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="image-upload"
                    />
                    <label htmlFor="image-upload" className="cursor-pointer">
                      {imagePreview ? (
                        <div className="space-y-4">
                          <img
                            src={imagePreview}
                            alt="Preview"
                            className="max-w-full max-h-64 mx-auto rounded-lg shadow-lg"
                          />
                          <p className="text-sm text-green-600 font-medium">✓ Image uploaded successfully</p>
                        </div>
                      ) : (
                        <div className="space-y-3">
                          <Upload className="w-12 h-12 mx-auto text-slate-400" />
                          <div>
                            <p className="text-slate-700 font-medium">Click to upload reference image</p>
                            <p className="text-sm text-slate-500">PNG, JPG up to 10MB</p>
                          </div>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  className="w-full py-6 text-lg bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white shadow-xl"
                >
                  Submit Custom Order
                </Button>

                {/* Info Note */}
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
                  <p className="text-sm text-blue-900">
                    <strong>Note:</strong> After submitting, our team will contact you within 24 hours to discuss pricing, timeline, and design finalization.
                  </p>
                </div>
              </form>
            ) : (
              /* Success Message */
              <div className="text-center py-16 space-y-6">
                <CheckCircle2 className="w-24 h-24 mx-auto text-green-500" />
                <h2 className="font-display text-3xl text-slate-900">
                  Order Submitted Successfully!
                </h2>
                <p className="text-lg text-slate-700 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>! We've received your custom jewelry request.
                </p>
                <div className="bg-green-50 border border-green-200 rounded-xl p-6 max-w-md mx-auto">
                  <p className="text-sm text-green-900">
                    Our team will contact you at <strong>{formData.mobile}</strong> within 24 hours.
                  </p>
                </div>
                <div className="pt-6">
                  <a href={`tel:${shopInfo.phone}`}>
                    <Button size="lg" className="bg-amber-600 hover:bg-amber-700">
                      <Phone className="w-5 h-5" />
                      Call Us for Urgent Inquiries
                    </Button>
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-12 bg-slate-100">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h3 className="font-display text-2xl mb-4 text-slate-900">
              Need Help with Your Design?
            </h3>
            <p className="text-slate-700 mb-6">
              Our jewelry experts are available to assist you
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={`tel:${shopInfo.phone}`}>
                <Button size="lg">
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
      </section>
    </Layout>
  );
};

export default CustomOrder;
