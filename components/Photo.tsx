import { asset } from "@/lib/asset";

type PhotoProps = {
 name: string; alt: string; width: number; height: number;
 loading?: "eager" | "lazy"; fetchPriority?: "high" | "low" | "auto";
};

/** Foto com um recorte mais leve para celular. O recorte segue o object-position de globals.css. */
export default function Photo({name, ...props}: PhotoProps) {
 return <picture>
  <source media="(max-width: 600px)" srcSet={asset("/"+name+"-celular.webp")}/>
  <img src={asset("/"+name+".webp")} draggable="false" {...props}/>
 </picture>
}
