# RumeliSepeti - Online Restoran Sipariş Sistemi

RumeliSepeti, kullanıcıların restoran menüsünden ürün seçip online sipariş verebildiği, sepetini yönetebildiği ve geçmiş siparişlerini görüntüleyebildiği bir React JS web uygulamasıdır. Bu proje, BLG331 Web Teknolojileri dersi dönem projesi kapsamında geliştirilmiştir.

Projede backend bağlantısı bulunmamaktadır; ürünler, kuponlar ve geçmiş siparişler `src/data/` altındaki JSON dosyaları (mock data) ile sağlanır, sepet ve sipariş verileri `Local Storage` üzerinde saklanır.

## Kullanılan Teknolojiler
- **React JS** (Vite)
- **React Router v6** (Dinamik route'lar ve programatik yönlendirme)
- **Context API** (`CartContext`, `ToastContext`)
- **Tailwind CSS** (Responsive tasarım)
- **Local Storage** (Sepet, kupon ve sipariş geçmişi saklama)

## Proje Yapısı

```text
src/
 ├─ components/
 │   ├─ cart/       (CartIcon, CartItem, CartSummary)
 │   ├─ form/       (AddressForm, CheckoutForm, CouponInput, CreditCardForm, PaymentOptions)
 │   ├─ layout/     (Footer, Layout, Navbar)
 │   ├─ product/    (CategoryFilter, ExtraOptions, ProductCard, ProductList)
 │   └─ ui/         (Badge, Button, Input, Loader, Modal, QuantitySelector, SearchBar, Toast)
 ├─ context/        (CartContext, ToastContext)
 ├─ data/           (coupons.json, orders.json, products.json)
 ├─ pages/          (Home, Menu, ProductDetail, Cart, Checkout, OrderConfirmation, PastOrders, NotFound)
 ├─ utils/          (cn.js, orders.js, price.js)
 ├─ App.jsx
 └─ main.jsx
```

## Sayfalar (Routes)
- `/` → Ana Sayfa (Tanıtım banner'ı, arama çubuğu, günün fırsatı/kampanya, kategoriler, popüler ürünler)
- `/menu` → Menü Listesi (6 kategori filtresi, ürün arama, fiyata göre artan/azalan sıralama)
- `/urun/:id` → Ürün Detay (Besin değerleri, porsiyon seçimi, ekstra malzemeler, adet, sipariş notu)
- `/sepet` → Sepet Sayfası (Ürün listesi, adet güncelleme, silme, sepeti temizle, kupon kodu, KDV ve toplam)
- `/siparis` → Sipariş Formu (Teslimat/adres bilgileri, teslimat zamanı, ödeme yöntemi, form validasyonu)
- `/siparis-onay` → Sipariş Onay (Sipariş numarası, tahmini teslimat süresi ve sipariş özeti)
- `/siparislerim` → Geçmiş Siparişler (Sipariş durumu, detay modalı ve "Tekrar Sipariş Ver")
- `*` → 404 Sayfa Bulunamadı

## Örnek Kupon Kodları
- `YENI20`: %20 indirim (alt limit yok)
- `RUMELI20`: %20 indirim (min. 500 TL)
- `HOSGELDIN`: 100 TL indirim (min. 300 TL)
- `TATLI50`: 50 TL indirim (min. 200 TL)

## Kurulum ve Çalıştırma
1. Proje klasöründe terminali açın.
2. Bağımlılıkları yükleyin:
   ```bash
   npm install
   ```
3. Geliştirme sunucusunu başlatın:
   ```bash
   npm run dev
   ```
4. Tarayıcıda `http://localhost:5173` adresini açın.
