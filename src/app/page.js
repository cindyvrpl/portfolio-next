import Hero from "@/components/Hero";
import Kartu from "@/components/Kartu";

const hobi = [
  "Memasak",
  "Membaca Alternative Universe",
  "Menonton film",
  "Badminton",
  "Mendengarkan Musik",
  "Bermain Game",
];

const rencana = [
  "Menuntaskan Kelas Industri UBIG sampai Semester 4",
  "Magang di perusahaan teknologi",
  "Bekerja sebagai Web Developer",
];

const skills = [
  "HTML (Menengah)",
  "CSS (Menengah)",
  "Git dan GitHub (Dasar)",
  "Desain poster dengan Canva (Mahir)",
  "JavaScript (Dasar)",
];

const jadwal = [
  {
    hari: "Selasa",
    waktu: "19.00 - 20.00",
    kegiatan: "Membaca ulang modul",
  },
  {
    hari: "Kamis",
    waktu: "19.00 - 21.00",
    kegiatan: "Mengerjakan tugas praktik",
  },
  {
    hari: "Jumat",
    waktu: "19.30 - 20.30",
    kegiatan: "Merekam video dan menulis laporan",
  },
];

export default function Home() {
  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <Hero
        nama="Cindy Verlita"
        tagline="Siswa kelas X PPLG 1, calon Junior Web Developer di Kelas Industri UBIG."
      />

      <div className="mt-10 space-y-6">
        <Kartu judul="Tentang Saya">
          <p className="leading-relaxed text-gray-700">
            Saya tinggal di Blitar dan senang mencoba hal baru
            di dunia teknologi. Saya ingin bisa membuat website
            yang bermanfaat untuk sekolah dan UMKM di sekitar rumah.
          </p>
        </Kartu>

        <div className="grid gap-6 md:grid-cols-2">
          <Kartu judul="Hobi">
            <ul className="list-disc space-y-1 pl-5 text-gray-700">
              {hobi.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </Kartu>

          <Kartu judul="Cita-cita">
            <p className="mb-3 text-gray-700">
              Menjadi <strong>Full Stack Web Developer.</strong>
            </p>

            <p className="mb-3 text-gray-700">
              Langkah yang saya rencanakan:
            </p>

            <ol className="list-decimal space-y-2 pl-5 text-gray-700">
              {rencana.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </Kartu>
        </div>

        <Kartu judul="Keahlian">
          <ul className="list-disc space-y-1 pl-5 text-gray-700">
            {skills.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <p className="mt-4 text-gray-700">
            Ada 5 keahlian yang sedang saya kembangkan.
          </p>
        </Kartu>

        <Kartu judul="Jadwal Belajar">
          <p className="mb-3 font-semibold text-gray-700">
            Jadwal belajar mandiri setiap minggu
          </p>

          <div className="overflow-x-auto">
            <table className="w-full table-fixed text-left text-sm text-gray-700">
              <thead className="bg-utama text-white">
                <tr>
                  <th className="w-1/5 p-2">Hari</th>
                  <th className="w-1/4 p-2">Waktu</th>
                  <th className="p-2">Kegiatan</th>
                </tr>
              </thead>

              <tbody>
                {jadwal.map((item) => (
                  <tr key={item.hari}>
                    <td className="border p-2">{item.hari}</td>
                    <td className="border p-2">{item.waktu}</td>
                    <td className="border p-2">{item.kegiatan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Kartu>
      </div>
    </main>
  );
}