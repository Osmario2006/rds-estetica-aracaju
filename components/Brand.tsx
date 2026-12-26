import { asset } from "@/lib/asset";
export function Whatsapp({size=20}:{size?:number}) {
 return <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
  <path fillRule="evenodd" d="M12.06 1.05A10.92 10.92 0 0 0 2.6 17.43L1 23.25l5.96-1.56A10.92 10.92 0 1 0 12.06 1.05Zm0 1.85a9.07 9.07 0 1 1-4.52 16.94l-.34-.2-3.54.94.95-3.46-.22-.36A9.07 9.07 0 0 1 12.06 2.9Z" />
  <path d="M9.5 7.34c-.2-.45-.4-.46-.6-.46h-.52c-.26 0-.52.1-.76.35-.31.35-1.12 1.11-1.12 2.64 0 1.55 1.14 3.04 1.3 3.23.17.25 2.21 3.49 5.45 4.64 2.68.97 3.21.42 3.8.08.66-.41 1.1-1.43 1.12-2.09.01-.23-.1-.37-.34-.49l-2.26-1.1c-.28-.11-.44-.12-.62.13l-1 1.2c-.16.19-.34.21-.63.08a8.3 8.3 0 0 1-3.88-3.37c-.16-.27-.02-.42.12-.59.34-.4.89-.95.89-1.28 0-.18-.07-.33-.14-.51Z" />
 </svg>
}
export function Insta(){
 return <svg width="20" height="20" viewBox="0 0 24 24" stroke="currentColor" fill="none" strokeWidth="1.9" aria-hidden="true"><rect x="2.7" y="2.7" width="18.6" height="18.6" rx="5.2"/><circle cx="12" cy="12" r="4.35"/><circle cx="17.8" cy="6.3" r="1.2" fill="currentColor" stroke="none"/></svg>
}
export function Logo(){
 return <a href="#inicio" className="brand" aria-label="RDS Estética Automotiva, início"><img src={asset("/rds.svg")} alt="RDS Estética Automotiva" width="134" height="51"/></a>
}
