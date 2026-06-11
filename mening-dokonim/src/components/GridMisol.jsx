function GridMisol() {
  return (
    <div className="container">

      <div className="row">

        <div className="col-6">Chap</div>
        <div className="col-6">O'ng</div>

      </div>

      <div className="row">

        <div className="col-4">1-qism</div>
        <div className="col-4">2-qism</div>
        <div className="col-4">3-qism</div>

      </div>

      <div className="row">

        <div className="col-12 col-md-4">Karta 1</div>
        <div className="col-12 col-md-4">Karta 2</div>
        <div className="col-12 col-md-4">Karta 3</div>

      </div>

      <div className="mt-3">
        <button className="btn btn-primary">Ko'k tugma</button>
        <button className="btn btn-danger btn-sm ms-2">Kichik qizil</button>
        <button className="btn btn-outline-success ms-2">Chegarali yashil</button>
      </div>

      <div className="card mt-3">
        <img src="rasm.jpg" className="card-img-top" alt="rasm" />
        <div className="card-body">
          <h5 className="card-title">Mahsulot nomi</h5>
          <p className="card-text">Tavsif</p>
          <button className="btn btn-primary">Sotib olish</button>
        </div>
      </div>

      <div className="mt-3">
        <div className="alert alert-success">Muvaffaqiyat!</div>
        <div className="alert alert-warning">Diqqat!</div>
        <span className="badge bg-danger">5</span>
      </div>

      <div className="mt-3 mb-2 px-4 py-2">...</div>

    </div>
  );
}

export default GridMisol;