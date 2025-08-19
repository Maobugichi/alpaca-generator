import { useEffect, useRef, useState } from "react"
import { Button } from "../components/button"
import { ImageContainer } from "../components/image-container"
import { accessory } from "../objects"
import neck from "../assets/alpaca/neck/default.png"
import ear from "../assets/alpaca/ears/default.png"
import hair from "../assets/alpaca/hair/default.png"
import eye from "../assets/alpaca/eyes/default.png"
import mouth from "../assets/alpaca/mouth/default.png"
import leg from "../assets/alpaca/leg/default.png"
import accessories from "../assets/alpaca/accessories/headphone.png"
import background from "../assets/alpaca/backgrounds/blue50.png"
import { animate, inView, stagger } from "motion"
import nose from "../assets/alpaca/nose.png"
import { CloudDownload } from "lucide-react"
type AccessoryKey =  keyof typeof accessory;
type InnerKeys<T extends AccessoryKey> = keyof typeof accessory[T];

interface AvatarParts {
  Hair: string;
  Ear: string;
  Eye: string;
  Mouth: string;
  Leg: string;
  Neck: string;
  Accessory:string
  Background:string
}

const Page = () => {
    const defaultAvatar: AvatarParts = {
      Hair: hair,
      Ear: ear,
      Eye: eye,
      Mouth: mouth,
      Leg: leg,
      Neck: neck,
      Accessory:accessories,
      Background:background
    };
    const [ objKey, setObjKey ] = useState<AccessoryKey | null>(null);
    const [activeStyleIndex, setActiveStyleIndex] = useState<number | undefined>(undefined);
    const [ imageObject , setImageObject ] = useState<AvatarParts>({
      Hair:'',
      Ear:'',
      Eye:'',
      Mouth:'',
      Leg:'',
      Neck:'',
      Accessory:'',
      Background:''
    })
    const [ activeIndex , setActiveIndex ] = useState<number |  undefined>(undefined)
    const newArray: AccessoryKey[] = (Object.keys(accessory) as AccessoryKey[])
    const imageRef = useRef<HTMLDivElement | null>(null)
    function accessorize(e:React.MouseEvent<HTMLButtonElement>,i:number) {
        const key = e.currentTarget.dataset.key as AccessoryKey;
        setObjKey(key)
        setActiveIndex(i)
        setActiveStyleIndex(undefined)
    }
    function randomize() {
      const count = Math.random() < 0.5 ? 1 : 2;
      const updates: Partial<Record<AccessoryKey,string>> = {}
      const chosenKeys:AccessoryKey[] = []
      setActiveIndex(undefined)
      setActiveStyleIndex(undefined)
      setObjKey(null)
      while (chosenKeys.length < count) {
        const random = Math.floor(Math.random() * newArray.length)
        const key = newArray[random];
        if (!chosenKeys.includes(key) ) {
          chosenKeys.push(key)
        }
      }
      for (let key of chosenKeys) {
        const options = Object.values(accessory[key]) as string[];
        const randomIndex = Math.floor(Math.random() * options.length);
        const item = options[randomIndex];
        updates[key] = item;
      }
      setImageObject((prev:any) => {
        return {
          ...prev,
          ...updates
        }
      })
    }

    function downloadImage() {
      if (!imageRef.current) return

      const { width , height } = imageRef.current.getBoundingClientRect();
      const canvas = document.createElement('canvas');
      canvas.width = width
      canvas.height = height

      const ctx = canvas.getContext('2d')

      if (!ctx) return

      const layers = [ 
          imageObject.Background,
          imageObject.Leg,
          imageObject.Neck,
          imageObject.Ear,
          imageObject.Hair,
          imageObject.Eye,
          nose,
          imageObject.Mouth,
          imageObject.Accessory
      ]

      let loadedCount = 0

      layers.forEach((src:string) => {
        const img = new Image();
        img.src = src

        img.onload = () => {
          ctx.drawImage(img,0,0 ,width,height)
          loadedCount++
          if (loadedCount === layers.length) {
            const link = document.createElement('a')
            link.download = "alpaca.png";
            link.href = canvas.toDataURL("image/png")
            link.click()
          }
        }
      })
    }

    const buttonRef = useRef<(HTMLButtonElement | null)[]>([])
    const buttonStyleRef = useRef<(HTMLButtonElement | null)[]>([])
    function applyAction(e:React.MouseEvent<HTMLButtonElement>,i:number) {
      if (!objKey) return;
      const key = e.currentTarget.dataset.key as InnerKeys<typeof objKey>
      const selectedAsset = accessory[objKey][key];
      setImageObject((prev:any) => {
        return {
          ...prev,
          [objKey]:selectedAsset
        }
      })
      setActiveStyleIndex(i)
    }

    useEffect(() => {
     const buttons = buttonRef.current.filter((el): el is HTMLButtonElement => !!el);
      if (buttons.length > 0) {
        animate(buttons, { y: [80, 0], opacity: [0, 0.3] }, { type: "spring", stiffness: 50, delay: stagger(0.3) });
      }
      setImageObject(defaultAvatar)
    },[])

    useEffect(() => {
      if (!objKey) return
       const styles = buttonStyleRef.current.filter((el): el is HTMLButtonElement => !!el);
      if (styles.length > 0) {
        inView(styles,() => {
           animate(styles, { y: [80, 0], opacity: [0, 0.3] }, { type: "spring", stiffness: 50, delay: stagger(0.3) })
          
        })
       
      }
    },[objKey])
    return(
        <section className="font-comic h-screen grid place-items-center">
            <h1 className="text-5xl mt-5 font-bold text-center h-20">Image generator</h1>
            <div className="flex flex-col lg:flex-row h-full  w-[90%] md:w-[80%] mx-auto gap-7">
              <div className=" w-full lg:w-[45%] grid gap-4">
                <ImageContainer ref={imageRef} src={imageObject}/>
                <div className="flex gap-4 pb-10 items-center justify-center w-full">
                 <Button content="randomize" className="h-8 w-24 rounded-sm" getTag={randomize}/>
                 <Button content={ <>
                  Download <CloudDownload size={12} />
                </>} className="h-8 w-26 flex items-center justify-center gap-1 rounded-sm" getTag={downloadImage}/>
                </div> 
              </div>
             
              <div className=" lg:w-[35%]  h-fit grid place-items-center gap-6">
                <div className="w-full grid gap-3">
                   <h3 className="text-lg font-semibold">Accessorize your Alpaca</h3>
                   <div className="h-full grid w-full grid-cols-3 gap-2">
                    {
                     newArray.map((item:string,i:number) => <Button  innerRef={(el:any) => (buttonRef.current[i] = el)} key={item} dataKey={item} getTag={accessorize} index={i} activeIndex={activeIndex} content={item} className="border-2 border-blue-700 h-12 w-[95%] rounded-full font-semibold opacity-45" />)
                    }
                   </div>
                </div>  
               { objKey && <div className="h-fit w-full grid gap-3">
                  <h3 className="text-lg font-semibold">Style</h3>
                  <div className="grid grid-cols-3 gap-2">
                    { (Object.keys(accessory[objKey]) as InnerKeys<typeof objKey>[]).map((innerKey:string, i:number) => (
                     <Button innerRef={(el:any) => buttonStyleRef.current[i] = el} key={innerKey} dataKey={innerKey} content={innerKey} index={i} activeIndex={activeStyleIndex} getTag={applyAction} className="border-2 h-12 w-[95%] rounded-3xl border-blue-700 font-semibold  opacity-45" />)
                     )}  
                  </div>
                 
                </div> }
              </div>
              <div>
              </div>
            </div>
           
        </section>
    )
}

export default Page