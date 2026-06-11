import { useState } from 'react'

function Hisoblagich() {
  const [son, setSon] = useState(0);

  return (
    <div>
      <p>Siz {son} marta bosdingiz</p>

      <button onClick={() => setSon(son + 1)}>
        Bosish
      </button>

      <button onClick={() => setSon(0)}>
        Nolga qaytarish
      </button>
    </div>
  );
}

export default Hisoblagich;