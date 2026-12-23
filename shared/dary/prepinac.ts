// Přepínač darů s potvrzením: bez NEXT_PUBLIC_DARY=1 se odkaz „Chci potvrzení o daru“ neukáže a API darů vrací 404.
// Proměnná NEXT_PUBLIC_ se do kódu vkládá při buildu – po změně na Vercelu je potřeba nové nasazení.
export const daryZapnute = () => process.env.NEXT_PUBLIC_DARY === '1'
