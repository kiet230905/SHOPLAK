export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="about">
      <div className="container">
        <p>© {year} ShopLAK · Bài tập môn Công nghệ lập trình hiện đại</p>
        <p>Hotline: 0949949169 · Email: shopleanhkiet@gmail.com</p>
      </div>
    </footer>
  );
}