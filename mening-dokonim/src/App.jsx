import Mahsulot from './components/Mahsulot'
const mahsulotlar = [
  {
    id: 1,
    nomi: "MacBook Pro",
    narxi: 12000000,
    rasm: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300",
    tavsif: "Apple M3 chip, 16GB RAM"
  },
  {
    id: 2,
    nomi: "iPhone 15",
    narxi: 8000000,
    rasm: "https://images.unsplash.com/photo-1696446701796-da61225697cc?w=300",
    tavsif: "A17 Pro chip, 48MP kamera"
  },
  {
    id: 3,
    nomi: "iPad Air",
    narxi: 6000000,
    rasm: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=300",
    tavsif: "M2 chip, 10.9 dyuym ekran"
  },
  {
    id: 4,
    nomi: "Apple Watch",
    narxi: 3500000,
    rasm: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=300",
    tavsif: "GPS + Cellular, Always-On Retina"
  },
  {
    id: 5,
    nomi: "AirPods Max",
    narxi: 2500000,
    rasm: "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?w=300",
    tavsif: "Active Noise Cancellation"
  },
  {
    id: 6,
    nomi: "Mac Mini",
    narxi: 5000000,
    rasm: "https://images.unsplash.com/photo-1631624217902-d89a3bb7bb23?w=300",
    tavsif: "M2 Pro chip, 16GB RAM"
  }
];

function App() {
  const [savat, setSavat] = useState([]);
  
  const [savatOchiq, setSavatOchiq] = useState(false);

  const savatgaQosh = (mahsulot) => {
    setSavat(prevSavat => {
      const mavjud = prevSavat.find(item => item.id === mahsulot.id);
      
      if (mavjud) {
        return prevSavat.map(item =>
          item.id === mahsulot.id
            ? { ...item, soni: item.soni + 1 }
            : item
        );
      } else {
        return [...prevSavat, { ...mahsulot, soni: 1 }];
      }
    });
  };

  const savatdanOchir = (id) => {
    setSavat(prevSavat => prevSavat.filter(item => item.id !== id));
  };

  const savatSoni = savat.reduce((sum, item) => sum + item.soni, 0);

  return (
    <div className="app">
      <Navbar 
        savatSoni={savatSoni}
        savatniOch={() => setSavatOchiq(!savatOchiq)}
      />

      <div className="container mt-4">
        {savatOchiq && (
          <Cart 
            savat={savat}
            ochir={savatdanOchir}
          />
        )}

        <h2 className="mb-4">
          <i className="bi bi-grid-3x3-gap-fill me-2"></i>
          Mahsulotlar
        </h2>

        <div className="row g-4">
          {mahsulotlar.map(mahsulot => (
            <div key={mahsulot.id} className="col-12 col-md-6 col-lg-4">
              <ProductCard
                mahsulot={mahsulot}
                savatgaQosh={savatgaQosh}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;