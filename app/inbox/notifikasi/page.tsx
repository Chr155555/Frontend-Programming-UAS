"use client";

import Link from "next/link";
import styles from "../inbox.module.css";
import { PROMOS_DATA } from "../../components/home/PromoList";

const PROMO_TIMES = [
  "Hari ini, 14:30",
  "Hari ini, 10:15",
  "Kemarin, 18:45",
  "Kemarin, 09:20",
  "27 Nov 2026",
  "25 Nov 2026",
  "20 Nov 2026",
];

const REKOMENDASI_NOTIF = [
  {
    id: "rek-1",
    title: "Mau ke Jogja atau Bali? Yuk cek tiket pesawatnya!",
    time: "Baru saja",
    desc: "Harga tiket penerbangan domestik sedang bersahabat minggu ini. Klik di sini untuk cari jadwal dan pesan tiket pesawatmu sekarang!",
    href: "/tiket",
  },
  {
    id: "rek-2",
    title: "Staycation Nyaman dengan Pemandangan Eksotis",
    time: "Hari ini, 12:10",
    desc: "Butuh penginapan strategis untuk liburan keluarga? Cek berbagai pilihan hotel terbaik dengan fasilitas lengkap di sini!",
    href: "/hotel",
  },
  {
    id: "rek-3",
    title: "Liburan Terima Beres dengan Paket Wisata Hemat",
    time: "Kemarin, 15:00",
    desc: "Jelajahi destinasi impian tanpa ribet atur jadwal. Lihat daftar paket perjalanan lengkap dengan harga spesial sekarang!",
    href: "/paket",
  },
  {
    id: "rek-4",
    title: "Jangan Lupa Cek Status & E-Tiket Pesananmu",
    time: "28 Nov 2026",
    desc: "Sudah memesan tiket pesawat atau kamar hotel? Pantau detail transaksi dan e-tiketmu langsung di halaman Pesanan.",
    href: "/histori",
  },
];

export default function NotifikasiPage() {
  const semuaNotifikasi = [
    ...REKOMENDASI_NOTIF.slice(0, 2),
    ...PROMOS_DATA.map((promo, index) => ({
      id: `promo-${promo.id}`,
      title: `[${promo.tag}] Promo Spesial Kode: ${promo.code}`,
      time: PROMO_TIMES[index % PROMO_TIMES.length],
      desc: `${promo.title}. Gunakan kode promo ${promo.code} — klik di sini untuk klaim promo di halaman utama!`,
      href: "/#promo",
    })),
    ...REKOMENDASI_NOTIF.slice(2),
  ];

  return (
    <section className={styles.notifSection}>
      <h2 className={styles.sectionTitle}>Notifikasi &amp; Promo Menarik</h2>
      <div className={styles.notifList}>
        {semuaNotifikasi.map((item) => (
          <Link
            key={item.id}
            href={item.href}
            className={styles.notifCard}
            style={{ textDecoration: "none", color: "inherit" }}
          >
            <div className={styles.notifHeader}>
              <h3>{item.title}</h3>
              <span className={styles.notifTime}>{item.time}</span>
            </div>
            <p className={styles.notifDesc}>{item.desc}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}