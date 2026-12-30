export function IconCart() {
    return (
    <svg className="text-blue-600" xmlns={"http://www.w3.org/2000/svg"} width={"1.7em"} height={"1.7em"} viewBox={"0 0 24 24"} fill={"none"} aria-hidden={"true"} focusable={"false"}>
        <path d={"M6.29977 5H21L19 12H7.37671M20 16H8L6 3H3M9 20C9 20.5523 8.55228 21 8 21C7.44772 21 7 20.5523 7 20C7 19.4477 7.44772 19 8 19C8.55228 19 9 19.4477 9 20ZM20 20C20 20.5523 19.5523 21 19 21C18.4477 21 18 20.5523 18 20C18 19.4477 18.4477 19 19 19C19.5523 19 20 19.4477 20 20Z"} stroke="currentColor" strokeWidth={"2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
    </svg>);
}
export function IconLoad() {
  return (<svg className="text-green-600" xmlns={"http://www.w3.org/2000/svg"} width={"1.7em"} height={"1.7em"} viewBox={"0 0 24 24"} aria-hidden={"true"} focusable={"false"}><title /><path d={"M3,12.3v7a2,2,0,0,0,2,2H19a2,2,0,0,0,2-2v-7"} fill={"none"} stroke='currentColor' strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} /><polyline data-name={"Right"} fill={"none"} points={"7.9 12.3 12 16.3 16.1 12.3"} stroke='currentColor' strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} /><line fill={"none"} stroke='currentColor' strokeLinecap={"round"} strokeLinejoin={"round"} strokeWidth={"2"} x1={"12"} x2={"12"} y1={"2.7"} y2={"14.2"} /></svg>);
}
export function IconDelete(){
    return(
    <svg xmlns="http://w3.org" className="text-white" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-label="Tacho de basura">
        <path d="M3 6h18" />
        <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
        <path d="M10 11v6" />
        <path d="M14 11v6" />
    </svg>
    )
}
export function IconScanner({ className = "w-6 h-6" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <path d="M3 7V5a2 2 0 0 1 2-2h2" />
      <path d="M17 3h2a2 2 0 0 1 2 2v2" />
      <path d="M21 17v2a2 2 0 0 1-2 2h-2" />
      <path d="M7 21H5a2 2 0 0 1-2-2v-2" />
      <line x1="3" y1="12" x2="21" y2="12" />
    </svg>
  );
}