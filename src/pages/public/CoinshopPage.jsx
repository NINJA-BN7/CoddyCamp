import React, { useState } from 'react';
import { Coins, ShoppingBag, Sparkles, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAppData } from '../../context/AppDataContext';
import Modal from '../../components/Modal';

export default function CoinshopPage() {
  const { shopItems, students, purchaseShopItem } = useAppData();
  const [selectedStudentId, setSelectedStudentId] = useState(
    students[0]?.id || ''
  );
  const [buyingItem, setBuyingItem] = useState(null);
  const [orderStatus, setOrderStatus] = useState(null);

  const activeStudent = students.find(
    (s) => s.id === Number(selectedStudentId)
  );

  const handleOpenBuy = (item) => {
    setBuyingItem(item);
    setOrderStatus(null);
  };

  const handleConfirmPurchase = (e) => {
    e.preventDefault();
    const res = purchaseShopItem(buyingItem.id, selectedStudentId);
    setOrderStatus(res);
  };

  return (
    <div className="pt-28 pb-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        <div className="rounded-3xl p-8 sm:p-12 bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] text-white shadow-2xl shadow-orange-500/25 mb-12 relative overflow-hidden">
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-4 h-4" />
                Coddy Camp Gamification
              </div>
              <h1 className="text-3xl sm:text-5xl font-black">
                Coddy Coinshop Do‘koni
              </h1>
              <p className="text-white/90 text-sm sm:text-base leading-relaxed">
                Darslarga o‘z vaqtida keling, uy vazifalarini 100% bajaring va
                hackatonlarda qatnashing. Har bir faollik uchun{' '}
                <strong>Coddy Coin</strong> yig‘ing va ularni zamonaviy
                gadjetlarga almashtiring!
              </p>
            </div>

            {/* Balance Checker Card */}
            <div className="bg-slate-950/25 backdrop-blur-md p-5 rounded-2xl border border-white/20 min-w-[280px] space-y-3">
              <label className="text-xs font-bold uppercase tracking-wider text-white/80 block">
                O‘quvchi balansini tekshirish
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white text-slate-900 text-sm font-semibold focus:outline-none"
              >
                {students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.fullName} ({st.group})
                  </option>
                ))}
              </select>
              {activeStudent && (
                <div className="flex items-center justify-between pt-1">
                  <span className="text-xs text-white/85">Joriy balans:</span>
                  <span className="inline-flex items-center gap-1.5 text-lg font-black">
                    <Coins className="w-5 h-5 text-yellow-300" />
                    {activeStudent.coins} coin
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {shopItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl overflow-hidden bg-white dark:bg-[#161D2F] border border-slate-200 dark:border-slate-800 hover:border-[#FF6B00] transition-all flex flex-col shadow-sm"
            >
              <div className="relative h-56 overflow-hidden bg-slate-100 dark:bg-slate-900">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-lg text-xs font-bold bg-slate-950/75 text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <span
                  className={`absolute top-3 right-3 px-3 py-1 rounded-lg text-xs font-bold ${
                    item.stock > 0
                      ? 'bg-emerald-500 text-white'
                      : 'bg-red-500 text-white'
                  }`}
                >
                  {item.stock > 0 ? `${item.stock} dona qoldi` : 'Tugagan'}
                </span>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                  {item.name}
                </h3>

                <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[#FF6B00] font-black text-xl">
                    <Coins className="w-5 h-5" />
                    <span>{item.price} coin</span>
                  </div>

                  <button
                    disabled={item.stock <= 0}
                    onClick={() => handleOpenBuy(item)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 disabled:opacity-40 transition"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Sotib olish
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Purchase Modal */}
      <Modal
        isOpen={!!buyingItem}
        onClose={() => setBuyingItem(null)}
        title="Coinshop orqali xarid qilish"
      >
        {buyingItem && (
          <form onSubmit={handleConfirmPurchase} className="space-y-4">
            <div className="flex items-center gap-4 p-3.5 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800">
              <img
                src={buyingItem.image}
                alt={buyingItem.name}
                className="w-16 h-16 rounded-xl object-cover"
              />
              <div>
                <h4 className="font-bold text-slate-900 dark:text-white">
                  {buyingItem.name}
                </h4>
                <p className="text-sm font-extrabold text-[#FF6B00]">
                  Narxi: {buyingItem.price} coin
                </p>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase text-slate-500 mb-1.5">
                O‘quvchini tanlang
              </label>
              <select
                value={selectedStudentId}
                onChange={(e) => setSelectedStudentId(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-[#0B0F19] border border-slate-200 dark:border-slate-800 text-sm text-slate-900 dark:text-white focus:outline-none focus:border-[#FF6B00]"
              >
                {students.map((st) => (
                  <option key={st.id} value={st.id}>
                    {st.fullName} — {st.coins} coin
                  </option>
                ))}
              </select>
            </div>

            {orderStatus && !orderStatus.success && (
              <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-sm flex items-center gap-2">
                <AlertCircle className="w-5 h-5 shrink-0" />
                <span>{orderStatus.message}</span>
              </div>
            )}

            {orderStatus && orderStatus.success ? (
              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-sm flex items-center gap-2.5 font-semibold">
                <CheckCircle2 className="w-5 h-5 shrink-0" />
                <span>
                  Tabriklaymiz! Buyurtmangiz rasmiylashtirildi, sovg‘ani
                  administratsiyadan olishingiz mumkin.
                </span>
              </div>
            ) : (
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-bold text-white bg-gradient-to-r from-[#FF6B00] to-[#FF9E2C] hover:brightness-110 transition"
              >
                Xaridni tasdiqlash ({buyingItem.price} coin)
              </button>
            )}
          </form>
        )}
      </Modal>
    </div>
  );
}