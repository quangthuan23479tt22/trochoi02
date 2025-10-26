import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
// shadcn/ui components and lucide-react icons are assumed available in the environment
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectContent, SelectItem } from "@/components/ui/select";
import { Search } from "lucide-react";

// Single-file React component for a small game-domain directory / showcase
// Tailwind CSS utility classes are used for styling.

export default function GameDomainsApp() {
  // sample data - replace with API calls or dynamic storage as needed
  const initialDomains = [
    { id: 1, name: "zenless.zonezero", game: "Zenless Zone Zero", category: "MMO", rating: 4.6 },
    { id: 2, name: "wutheringwaves.gg", game: "Wuthering Waves", category: "RPG", rating: 4.4 },
    { id: 3, name: "geats-arena.com", game: "Kamen Rider: Geats", category: "Fighting", rating: 4.1 },
    { id: 4, name: "clash-rogue.io", game: "Rogue Clash", category: "Strategy", rating: 3.9 },
  ];

  const [domains, setDomains] = useState(initialDomains);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("popular");
  const [selected, setSelected] = useState(null);
  const [newDomainName, setNewDomainName] = useState("");
  const [newGameName, setNewGameName] = useState("");
  const [newCategory, setNewCategory] = useState("MMO");

  const categories = useMemo(() => ["All", "MMO", "RPG", "Fighting", "Strategy", "Action"], []);

  const filtered = useMemo(() => {
    let res = domains.filter((d) =>
      (d.name.toLowerCase().includes(query.toLowerCase()) || d.game.toLowerCase().includes(query.toLowerCase()))
    );
    if (category !== "All") res = res.filter((d) => d.category === category);
    if (sort === "popular") res = res.sort((a, b) => b.rating - a.rating);
    if (sort === "a-z") res = res.sort((a, b) => a.name.localeCompare(b.name));
    return res;
  }, [domains, query, category, sort]);

  function addDomain() {
    if (!newDomainName.trim() || !newGameName.trim()) return;
    const id = Math.max(0, ...domains.map((d) => d.id)) + 1;
    const newItem = {
      id,
      name: newDomainName.trim(),
      game: newGameName.trim(),
      category: newCategory,
      rating: Number((Math.random() * 1.5 + 3.5).toFixed(1)), // mock rating
    };
    setDomains((s) => [newItem, ...s]);
    setNewDomainName("");
    setNewGameName("");
  }

  function removeDomain(id) {
    setDomains((s) => s.filter((d) => d.id !== id));
    if (selected && selected.id === id) setSelected(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 to-slate-800 text-slate-100 p-6">
      <header className="max-w-6xl mx-auto mb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-extrabold">Game Domains Hub</h1>
            <p className="text-sm text-slate-300">Directory & showcase for game-related domains — find, add, and manage.</p>
          </div>
          <div className="flex gap-2 items-center">
            <div className="flex items-center gap-2 bg-slate-700/40 rounded-md px-3 py-1">
              <Search className="w-4 h-4 text-slate-200" />
              <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Tìm tên miền hoặc game..." className="bg-transparent border-0 p-0" />
            </div>
            <Select>
              <SelectTrigger className="w-40">{category}</SelectTrigger>
              <SelectContent>
                {categories.map((c) => (
                  <SelectItem key={c} onSelect={() => setCategory(c)}>{c}</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-40">{sort === 'popular' ? 'Sắp xếp: Phổ biến' : 'Sắp xếp: A-Z'}</SelectTrigger>
              <SelectContent>
                <SelectItem onSelect={() => setSort('popular')}>Phổ biến</SelectItem>
                <SelectItem onSelect={() => setSort('a-z')}>A - Z</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-12 gap-6">
        <section className="col-span-8">
          <div className="grid grid-cols-2 gap-4">
            {filtered.map((d) => (
              <motion.div key={d.id} whileHover={{ scale: 1.02 }} className="rounded-2xl shadow-lg bg-gradient-to-br from-slate-700/60 to-slate-700/30 p-4">
                <div className="flex justify-between items-start gap-3">
                  <div>
                    <h3 className="text-xl font-semibold">{d.name}</h3>
                    <p className="text-sm text-slate-300">{d.game} · <span className="text-slate-200">{d.category}</span></p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold">{d.rating}</div>
                    <div className="text-xs text-slate-300">rating</div>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" onClick={() => setSelected(d)}>Chi tiết</Button>
                    <Button variant="ghost" size="sm" onClick={() => navigator.clipboard?.writeText(`https://${d.name}`)}>Sao chép URL</Button>
                  </div>
                  <Button variant="destructive" size="sm" onClick={() => removeDomain(d.id)}>Xóa</Button>
                </div>
              </motion.div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="mt-6 text-center text-slate-300">Không tìm thấy kết quả — thử thay đổi bộ lọc.</div>
          )}
        </section>

        <aside className="col-span-4">
          <Card>
            <CardContent>
              <h4 className="text-lg font-semibold mb-2">Thêm tên miền mới</h4>
              <div className="flex flex-col gap-2">
                <Input placeholder="tên-miền.example" value={newDomainName} onChange={(e) => setNewDomainName(e.target.value)} />
                <Input placeholder="Tên game liên quan" value={newGameName} onChange={(e) => setNewGameName(e.target.value)} />
                <Select>
                  <SelectTrigger className="w-full">{newCategory}</SelectTrigger>
                  <SelectContent>
                    {categories.filter(c => c !== 'All').map(c => (
                      <SelectItem key={c} onSelect={() => setNewCategory(c)}>{c}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <div className="flex gap-2">
                  <Button onClick={addDomain}>Thêm</Button>
                  <Button variant="ghost" onClick={() => { setNewDomainName(''); setNewGameName(''); }}>Xóa</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardContent>
              <h4 className="text-lg font-semibold mb-2">Thống kê nhanh</h4>
              <div className="text-sm text-slate-300">Tổng tên miền: <strong className="text-slate-100">{domains.length}</strong></div>
              <div className="text-sm text-slate-300 mt-1">Hiện hiển thị: <strong className="text-slate-100">{filtered.length}</strong></div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardContent>
              <h4 className="text-lg font-semibold mb-2">Mẹo</h4>
              <ul className="text-sm text-slate-300 list-disc pl-5">
                <li>Luôn kiểm tra lịch sử domain trước khi mua.</li>
                <li>Sử dụng rating làm chỉ dẫn ban đầu, kiểm tra kỹ SEO & traffic.</li>
                <li>Liên kết với hệ thống thanh toán / API đăng ký để vận hành thực tế.</li>
              </ul>
            </CardContent>
          </Card>
        </aside>
      </main>

      {/* Modal / detail panel */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSelected(null)} />
          <motion.div initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="relative z-10 w-full max-w-2xl rounded-2xl bg-slate-800 p-6">
            <div className="flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-bold">{selected.name}</h2>
                <p className="text-sm text-slate-300">{selected.game} · {selected.category}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button onClick={() => navigator.clipboard?.writeText(`https://${selected.name}`)}>Mở</Button>
                <Button variant="ghost" onClick={() => setSelected(null)}>Đóng</Button>
              </div>
            </div>

            <div className="mt-4 text-slate-300">
              <p><strong>Rating:</strong> {selected.rating}</p>
              <p className="mt-2">Mô tả nhanh: Tên miền dùng cho fanpage / server / community của game — thay thế bằng nội dung thực tế khi có API.</p>
            </div>
          </motion.div>
        </div>
      )}

      <footer className="max-w-6xl mx-auto mt-10 text-center text-slate-400 text-xs">© {new Date().getFullYear()} Game Domains Hub — demo UI</footer>
    </div>
  );
}
