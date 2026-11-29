export default function Footer() {
    const tahun = new Date().getFullYear();

    return (
        <footer className="mt-auto bg-utama py-6 text-center text-sm text-white">
            <p>
                © {tahun} Cindy Verlita. Dibuat dengan Next.js di Kelas Industri UBIG.
            </p>
        </footer>
    );
}