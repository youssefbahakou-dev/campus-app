import { useState, useEffect } from 'react'
function Chrono() {
  const [temps, setTemps] = useState(0);

  useEffect(() => {
    console.log("Chrono démarré");
    const interval = setInterval(() => {
      setTemps(prev => prev + 1);
    }, 1000);
    return () => {
      console.log("Chrono arrêté");
      clearInterval(interval);
    };
  }, []);

  return (
    <div>
      <p>Temps écoulé : {temps} secondes</p>
    </div>
  );
}

export default Chrono;
