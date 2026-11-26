export default function TermékKártya({nev,ar,akcio,keszlet,ertekeles}){

  
  const ujErtek = ar-(ar*(akcio/100))
  const RundUjErtek = Math.round(ujErtek)
  const roundErtekeles = Math.round(ertekeles)
  const csillagok = Array.from({ length: 5 }, (_, index) =>
    index < roundErtekeles ? '★' : '☆'
    ).join('') 

  return(
    <div style={{  position: 'relative',  width: '300px',  padding: '20px',  border: '1px solid #ccc',  borderRadius: '8px',}}>
        {akcio > 0 && <p style={{color:'red',position:'absolute',top:'8px',right:'8px'}}>-{akcio}%</p>}
        <p>{nev}</p>
        <p style={{textDecoration:'line-through'}}>{ar}</p>
        <p>{RundUjErtek}</p>
        {keszlet <= 3  && keszlet > 0? <p style={{color:'orange'}}>Utolso 3 darab</p> : keszlet > 0 ? <p style={{color:'green'}}>készlet:{keszlet}</p> : <p style={{color:'red'}}>Elfogyott</p> }
        <p>{csillagok}</p>
    </div>
  )
}