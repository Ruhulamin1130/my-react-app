import { useState } from "react";

export default function Count() {
  const [Rans, setRans] = useState(0);
  const [sixes, setSixes] = useState(0);
  const [foures, setFoures] = useState(0);
  const single = () => {
    let newcount = Rans + 1;
    setRans(newcount);
  };

  const Four = () => {
    const addfour = Rans + 4;
    setRans(addfour);
    const totalFOur = foures + 1;
    setFoures(totalFOur);
  };
  const Six = () => {
    const updateRan = Rans + 6;
    setRans(updateRan);
    const totalsixes = sixes + 1;
    setSixes(totalsixes);
  };
  let styless = {
    border: "2px solid green",
    width: "350px",
  };

  return (
    <div style={styless}>
      <h1>count:{Rans}</h1>
      {Rans > 50 && <p>your run is {Rans} half sentury</p>}
      <p>total sixes : {sixes}</p>
      <p>total four : {foures}</p>
      <button onClick={single}>1 run</button>
      <button onClick={Four}>4 run</button>
      <button onClick={Six}>6 run</button>
    </div>
  );
}
