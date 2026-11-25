export default function Banner() {
  return (
    <section className="banner">
      <div className="banner-content">
        <span className="banner-tag">BỘ SƯU TẬP MỚI 2026</span>

        <h1>
          Nâng tầm bữa ăn
          <br />
          <span>Trọn vẹn yêu thương</span>
        </h1>

        <p>
          Khám phá bộ sưu tập chén đĩa sứ tinh tế,
          mang vẻ đẹp sang trọng đến từng bữa cơm gia đình.
        </p>

        <div className="banner-buttons">
          <a href="#products" className="banner-button">
            Mua sắm ngay →
          </a>
          <a href="#categories" className="banner-outline">
            Khám phá bộ sưu tập
          </a>
        </div>

        <div className="banner-note">
          ✦ Chất lượng cao cấp &nbsp; ✦ Thiết kế tinh tế
        </div>
      </div>

      <div className="banner-image">
        <img
          src="https://images.unsplash.com/photo-1610701596007-11502861dcfa?w=1000"
          alt="Bộ đồ ăn gốm sứ cao cấp"
        />
        <div className="banner-sale">
          <strong>30%</strong>
          <span>Ưu đãi</span>
        </div>
      </div>
    </section>
  );
}