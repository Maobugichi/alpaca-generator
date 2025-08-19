import nose from "../assets/alpaca/nose.png"

interface AvatarParts {
  Hair: string;
  Ear: string;
  Eye: string;
  Mouth: string;
  Leg: string;
  Neck: string;
  Accessory:string;
  Background:string
  
}
interface ContainerProps {
    src?:AvatarParts;
    alt?:string;
    ref?:React.Ref<HTMLDivElement>;
}


export const ImageContainer:React.FC<ContainerProps> = ({src, alt="alpaca" , ref }) => {
    return(
    <div ref={ref} className="relative w-full">
      <img className="absolute" src={src?.Background} alt="" />
      <img className="absolute z-40" src={src?.Accessory} alt="accessory" />
      <img className="absolute " src={src?.Ear} alt="ears" />
      <img className="absolute z-30" src={src?.Hair} alt="hair" />
      <img className="absolute z-30" src={src?.Eye} alt="eyes" />
      <img className="absolute z-20" src={nose} alt="nose" />
      <img className="absolute z-20" src={src?.Mouth} alt="mouth" />
      <img className="absolute" src={src?.Leg} alt="leg" />
      <img className="relative z-10"  src={src?.Neck} alt={alt}/> 
    </div>
   
)
}