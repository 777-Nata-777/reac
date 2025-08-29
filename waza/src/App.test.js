import react, { useState } from 'react';

function Contador() {
  const ([contar, setcontar]) = useState(0);
  const incrementar = () => {
    setcontar(contar + 1);
  }
  const disminuir = () => {
    setcontar(contar - 1);
  }
}
return(
  <div>
    <p>Conteo: {contar}</p>
    <button onClick={incrementar}>Incrementar</button>
    <button onClick={disminuir}>Disminuir</button>
</div>
)

export default Contador; 