import { useState, useEffect } from "react";
import Layout from "@/components/layout/Layout";
import ErrorBoundary from "@/components/ErrorBoundary";
import { loadJewelleryData, saveJewelleryData, loadCategoryInfo, saveCategoryInfo, loadCustomOrders, saveCustomOrders, syncFromSupabase } from "@/data/jewellery";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Link, Navigate } from "react-router-dom";

const ADMIN_USER = "Vishvajeet2527@gmail.com";
const ADMIN_PASS = "9359758554";

type MetalKey = "gold" | "silver";

const Admin = () => {
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Local editable copy (load current persisted data)
  const [data, setData] = useState<any>(() => JSON.parse(JSON.stringify(loadJewelleryData())));

  const [selectedMetal, setSelectedMetal] = useState<MetalKey | "">("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const [editingItem, setEditingItem] = useState<any | null>(null);

  // Admin-only state (must be declared unconditionally to preserve hook order)
  const metals: MetalKey[] = ["gold", "silver"];
  const [categoriesMeta, setCategoriesMeta] = useState<any>(() => loadCategoryInfo());
  const [showCategoryManager, setShowCategoryManager] = useState(false);
  const [newCat, setNewCat] = useState({ key: "", name: "", description: "", image: "" });
  const [view, setView] = useState<"items" | "orders">("items");
  const [orders, setOrders] = useState<any[]>(() => loadCustomOrders());
  const [modalImage, setModalImage] = useState<string | null>(null);
  const categoryKeys = Object.keys(categoriesMeta || {});
  // Temp inputs for adding a custom section
  const [newSectionKey, setNewSectionKey] = useState("");
  const [newSectionValue, setNewSectionValue] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === ADMIN_USER && password === ADMIN_PASS) {
      setLoggedIn(true);
    } else {
      alert("Invalid credentials");
    }
  };

  useEffect(() => {
    // If Supabase is configured and remote data exists, sync into localStorage and update admin state
    void (async () => {
      try {
        const remote = await syncFromSupabase();
        if (remote) {
          setData(JSON.parse(JSON.stringify(remote)));
          setCategoriesMeta(loadCategoryInfo());
        }
      } catch (e) {
        // ignore
      }
    })();
  }, []);

  if (!loggedIn) {
    return (
      <Layout>
        <section className="py-32 bg-slate-50 min-h-[60vh]">
          <div className="container mx-auto px-4 max-w-md">
            <h2 className="font-display text-3xl mb-6">Admin Login</h2>
            <form onSubmit={handleLogin} className="space-y-4 bg-white p-6 rounded-2xl shadow">
              <label className="text-sm font-medium">Email</label>
              <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={email} onChange={(e) => setEmail(e.target.value)} type="email" required />
              <label className="text-sm font-medium">Password</label>
              <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={password} onChange={(e) => setPassword(e.target.value)} type="password" required />
              <div className="flex items-center gap-2">
                <Button type="submit">Sign In</Button>
                <Link to="/" className="text-sm text-muted-foreground hover:text-foreground">Back Home</Link>
              </div>
              <p className="text-xs text-slate-600 mt-2">Use admin credentials to manage jewellery items.</p>
            </form>
          </div>
        </section>
      </Layout>
    );
  }

  // ADMIN DASHBOARD
  const items = selectedMetal && selectedCategory ? data[selectedMetal][selectedCategory] || [] : [];

  const resetForm = () => setEditingItem(null);

  const handleAddCategory = () => {
    const key = newCat.key.trim();
    if (!key) return alert("Category key is required (eg. necklaces)");
    if (categoriesMeta[key]) return alert("Category key already exists");

    const updatedMeta = { ...categoriesMeta, [key]: { name: newCat.name || key, description: newCat.description || "", image: newCat.image || "" } };
    setCategoriesMeta(updatedMeta);
    saveCategoryInfo(updatedMeta);

    // ensure data has arrays for both metals
    const current = loadJewelleryData();
    (['gold','silver'] as Array<MetalKey>).forEach((m) => {
      if (!current[m][key]) current[m][key] = [];
    });
    saveJewelleryData(current);

    setNewCat({ key: "", name: "", description: "", image: "" });
    alert("Category added");
  };

  const handleDeleteCategory = (key: string) => {
    if (!confirm(`Delete category ${key} and all items?`)) return;
    const updatedMeta = { ...categoriesMeta };
    delete updatedMeta[key];
    setCategoriesMeta(updatedMeta);
    saveCategoryInfo(updatedMeta);

    const current = loadJewelleryData();
    (['gold','silver'] as Array<MetalKey>).forEach((m) => {
      if (current[m][key]) delete current[m][key];
    });
    saveJewelleryData(current);
    setData(current);
    alert('Category removed');
  };

  const refreshOrders = () => setOrders(loadCustomOrders());

  const handleDeleteOrder = (id: string) => {
    if (!confirm('Delete this order?')) return;
    const updated = orders.filter(o => o.id !== id);
    setOrders(updated);
    // persist
    try { saveCustomOrders(updated); } catch (e) { console.error(e); }
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedMetal || !selectedCategory) return alert("Choose metal and category");
    const list = data[selectedMetal][selectedCategory] || [];
    // determine if we're updating existing or creating new
    const idx = list.findIndex((i: any) => i.id === editingItem.id);
    if (idx > -1) {
      list[idx] = editingItem;
    } else {
      // create - ensure unique id
      if (list.find((i: any) => i.id === editingItem.id)) {
        return alert("Item ID must be unique");
      }
      list.push(editingItem);
    }

    const updated = { ...data, [selectedMetal]: { ...data[selectedMetal], [selectedCategory]: list } };
    setData(updated);
    // persist
    saveJewelleryData(updated);
    setEditingItem(null);
  };

  const handleCreateClick = () => {
    setEditingItem({ id: `NEW-${Date.now()}`, name: "", weight: "", image: "", description: "", metalPurity: "", productCategory: "", productType: "", certification: "", hidePurity: false, hideCategory: false, hideType: false, hideCertification: false, customSections: {} });
  };

  const handleDelete = (id: string) => {
    if (!selectedMetal || !selectedCategory) return;
    if (!confirm(`Delete ${id}?`)) return;
    const list = (data[selectedMetal][selectedCategory] || []).filter((i: any) => i.id !== id);
    const updated = { ...data, [selectedMetal]: { ...data[selectedMetal], [selectedCategory]: list } };
    setData(updated);
    saveJewelleryData(updated);
  };

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "jewellery-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <ErrorBoundary>
      <Layout>
        <section className="py-12 bg-white pt-28 min-h-screen text-slate-800">
          <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-6">
            <h1 className="font-display text-2xl">Admin Dashboard</h1>
            <div className="flex items-center gap-3">
              <Button onClick={() => { setLoggedIn(false); setEmail(""); setPassword(""); }}>Logout</Button>
              <Button variant="outline" onClick={exportJSON}>Export JSON</Button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <h3 className="font-medium mb-2">Select Metal</h3>
              <div className="flex gap-2">
                {metals.map((m) => (
                  <button key={m} onClick={() => { setSelectedMetal(m); setSelectedCategory(""); }} className={`px-3 py-2 rounded ${selectedMetal === m ? 'bg-amber-600 text-white' : 'bg-white'}`}>
                    {m}
                  </button>
                ))}
              </div>

              <h3 className="font-medium mt-4 mb-2">Select Category</h3>
              <div className="grid grid-cols-2 gap-2">
                {categoryKeys.map((ck) => (
                  <button key={ck} onClick={() => setSelectedCategory(ck)} className={`px-2 py-2 text-sm rounded ${selectedCategory === ck ? 'bg-slate-700 text-white' : 'bg-white'}`}>
                    {categoriesMeta[ck]?.name || ck}
                  </button>
                ))}
              </div>

              <div className="mt-4">
                <button className="text-sm text-muted-foreground hover:text-foreground" onClick={() => setShowCategoryManager((s) => !s)}>
                  {showCategoryManager ? 'Close Category Manager' : 'Manage Categories'}
                </button>
              </div>

              {showCategoryManager && (
                <div className="mt-4 space-y-3">
                  <h4 className="font-medium">Add Category</h4>
                  <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="key (eg. necklaces)" value={newCat.key} onChange={(e) => setNewCat({ ...newCat, key: e.target.value })} />
                  <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="Display name" value={newCat.name} onChange={(e) => setNewCat({ ...newCat, name: e.target.value })} />
                  <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="Image URL (optional)" value={newCat.image} onChange={(e) => setNewCat({ ...newCat, image: e.target.value })} />
                  <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="Short description" value={newCat.description} onChange={(e) => setNewCat({ ...newCat, description: e.target.value })} />
                  <div className="flex gap-2">
                    <Button onClick={handleAddCategory}>Add Category</Button>
                    <Button variant="outline" onClick={() => setShowCategoryManager(false)}>Close</Button>
                  </div>

                  <div className="mt-4">
                    <h4 className="font-medium">Existing Categories</h4>
                    <div className="space-y-2 mt-2">
                      {categoryKeys.map((ck) => (
                        <div key={ck} className="flex items-center justify-between bg-white p-2 rounded">
                          <div>
                            <div className="font-medium">{categoriesMeta[ck]?.name || ck}</div>
                            <div className="text-xs text-slate-600">{categoriesMeta[ck]?.description}</div>
                          </div>
                          <div>
                            <Button size="sm" variant="destructive" onClick={() => handleDeleteCategory(ck)}>Delete</Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-6">
                <Button onClick={handleCreateClick}>Create New Item</Button>
              </div>
            </div>

            <div className="md:col-span-2">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <button className={`px-3 py-1 rounded ${view === 'items' ? 'bg-amber-600 text-white' : 'bg-white'}`} onClick={() => setView('items')}>Items ({items.length})</button>
                  <button className={`px-3 py-1 rounded ${view === 'orders' ? 'bg-amber-600 text-white' : 'bg-white'}`} onClick={() => { setView('orders'); refreshOrders(); }}>Orders ({orders.length})</button>
                </div>
                <div>
                  {view === 'orders' ? <Button onClick={refreshOrders}>Refresh</Button> : <Button onClick={handleCreateClick}>Create New Item</Button>}
                </div>
              </div>

              {view === 'items' ? (
                <div className="space-y-3">
                  {items.map((it: any) => (
                    <div key={it.id} className="flex items-center justify-between bg-white p-3 rounded-2xl shadow">
                        <div className="flex items-center gap-4">
                        <img src={it.image} alt={it.name} className="w-16 h-16 object-cover rounded" />
                        <div>
                          <div className="font-semibold">{it.name}</div>
                          <div className="text-xs text-slate-600">{it.id} • {it.weight}</div>
                          <div className="text-xs text-slate-600">Purity: {it.metalPurity || '—'} • Category: {it.productCategory || selectedCategory || '—'}</div>
                          <div className="text-xs text-slate-600">Type: {it.productType || '—'} • Cert: {it.certification || '—'}</div>
                        </div>
                      </div>
                        <div className="flex items-center gap-2">
                        <Button size="sm" onClick={() => setEditingItem({ ...it, metalPurity: it.metalPurity || '', productCategory: it.productCategory || '', productType: it.productType || '', certification: it.certification || '' })}>Edit</Button>
                        <Button size="sm" variant="destructive" onClick={() => handleDelete(it.id)}>Delete</Button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.length === 0 ? (
                    <div className="text-sm text-slate-600">No custom orders yet.</div>
                  ) : (
                    orders.map(o => (
                      <div key={o.id} className="bg-white p-4 rounded shadow">
                        <div className="flex items-start gap-4">
                          {o.image ? (
                            <img
                              src={o.image}
                              className="w-24 h-24 object-cover rounded cursor-pointer"
                              onClick={() => setModalImage(o.image)}
                              alt={o.name}
                            />
                          ) : (
                            <div className="w-24 h-24 bg-slate-100 flex items-center justify-center">No Image</div>
                          )}
                          <div className="flex-1">
                            <div className="flex items-center justify-between">
                              <div className="font-semibold">{o.name} • <span className="text-xs text-slate-500">{o.mobile}</span></div>
                              <div className="text-xs text-slate-500">{new Date(o.createdAt).toLocaleString()}</div>
                            </div>
                            <div className="text-sm text-slate-700 mt-2">{o.description}</div>
                            <div className="text-xs text-slate-500 mt-2">Weight range: {o.minWeight} - {o.maxWeight} g</div>
                            <div className="mt-3 flex gap-2">
                              <Button size="sm" onClick={() => navigator.clipboard.writeText(`${o.name} - ${o.mobile} - ${location.origin}/custom-order`)}>Copy</Button>
                              <Button size="sm" variant="destructive" onClick={() => handleDeleteOrder(o.id)}>Delete</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* Edit/Create Form */}
              {editingItem && (
                <form onSubmit={handleSave} className="mt-6 bg-slate-50 p-4 rounded-2xl">
                  <h4 className="font-medium mb-2">{editingItem && editingItem.id ? 'Edit Item' : 'New Item'}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-xs">ID</label>
                      <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={editingItem.id} onChange={(e: any) => setEditingItem({ ...editingItem, id: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-xs">Name</label>
                      <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={editingItem.name} onChange={(e: any) => setEditingItem({ ...editingItem, name: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-xs">Weight</label>
                      <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={editingItem.weight} onChange={(e: any) => setEditingItem({ ...editingItem, weight: e.target.value })} required />
                    </div>
                    <div>
                      <label className="text-xs">Image URL</label>
                      <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={editingItem.image} onChange={(e: any) => setEditingItem({ ...editingItem, image: e.target.value })} />
                    </div>
                    <div className="md:col-span-2">
                      <label className="text-xs">Description</label>
                      <Textarea className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" value={editingItem.description} onChange={(e: any) => setEditingItem({ ...editingItem, description: e.target.value })} />
                    </div>
                    <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-3 mt-2">
                      <div>
                        <label className="text-xs">Metal Purity</label>
                        <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="e.g. 925 Silver, 22K" value={editingItem.metalPurity || ''} onChange={(e: any) => setEditingItem({ ...editingItem, metalPurity: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-xs">Product Category</label>
                        <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="e.g. Aarti" value={editingItem.productCategory || ''} onChange={(e: any) => setEditingItem({ ...editingItem, productCategory: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-xs">Type</label>
                        <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="e.g. Handcrafted" value={editingItem.productType || ''} onChange={(e: any) => setEditingItem({ ...editingItem, productType: e.target.value })} />
                      </div>
                      <div>
                        <label className="text-xs">Certification</label>
                        <Input className="bg-white text-slate-800 border border-gray-200 placeholder:text-slate-400" placeholder="e.g. ISI Marked" value={editingItem.certification || ''} onChange={(e: any) => setEditingItem({ ...editingItem, certification: e.target.value })} />
                      </div>
                    </div>
                    <div className="md:col-span-2 mt-2">
                      <div className="flex flex-wrap gap-4">
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" checked={!!editingItem.hidePurity} onChange={() => setEditingItem({ ...editingItem, hidePurity: !editingItem.hidePurity })} />
                          <span>Hide Metal Purity</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" checked={!!editingItem.hideCategory} onChange={() => setEditingItem({ ...editingItem, hideCategory: !editingItem.hideCategory })} />
                          <span>Hide Category</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" checked={!!editingItem.hideType} onChange={() => setEditingItem({ ...editingItem, hideType: !editingItem.hideType })} />
                          <span>Hide Type</span>
                        </label>
                        <label className="flex items-center gap-2 text-sm">
                          <input type="checkbox" checked={!!editingItem.hideCertification} onChange={() => setEditingItem({ ...editingItem, hideCertification: !editingItem.hideCertification })} />
                          <span>Hide Certification</span>
                        </label>
                      </div>
                    </div>
                  </div>
                    {/* Custom Sections Manager */}
                    <div className="md:col-span-2 mt-4">
                      <h4 className="font-medium mb-2">Custom Sections</h4>
                      <div className="space-y-2">
                        {editingItem.customSections && Object.keys(editingItem.customSections).length === 0 && (
                          <div className="text-sm text-slate-600">No custom sections yet.</div>
                        )}
                        {editingItem.customSections && Object.entries(editingItem.customSections).map(([k, v]) => (
                          <div key={k} className="flex items-center gap-2 bg-white p-2 rounded">
                            <div className="flex-1">
                              <div className="text-xs text-slate-500">{k}</div>
                              <div className="text-sm text-slate-800">{v}</div>
                            </div>
                            <div>
                              <Button size="sm" variant="destructive" onClick={() => {
                                const cs = { ...(editingItem.customSections || {}) };
                                delete cs[k];
                                setEditingItem({ ...editingItem, customSections: cs });
                              }}>Delete</Button>
                            </div>
                          </div>
                        ))}

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2 items-end">
                          <Input placeholder="Section key (eg. Care)" className="bg-white text-slate-800" value={newSectionKey} onChange={(e) => setNewSectionKey(e.target.value)} />
                          <Input placeholder="Section value" className="bg-white text-slate-800" value={newSectionValue} onChange={(e) => setNewSectionValue(e.target.value)} />
                          <div>
                            <Button onClick={() => {
                              const key = newSectionKey.trim();
                              if (!key) return alert('Section key required');
                              const cs = { ...(editingItem.customSections || {}) };
                              cs[key] = newSectionValue;
                              setEditingItem({ ...editingItem, customSections: cs });
                              setNewSectionKey(''); setNewSectionValue('');
                            }}>Add Section</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  <div className="mt-4 flex gap-2">
                    <Button type="submit">Save</Button>
                    <Button variant="outline" onClick={resetForm}>Cancel</Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
        </section>
        {/* Image modal */}
        {modalImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4" onClick={() => setModalImage(null)}>
            <div className="max-w-full max-h-[90vh]">
              <img src={modalImage} className="max-w-full max-h-[90vh] object-contain rounded" onClick={(e) => e.stopPropagation()} alt="Order" />
            </div>
          </div>
        )}
      </Layout>
    </ErrorBoundary>
  );
};

export default Admin;
