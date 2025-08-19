import { motion } from "motion/react";

interface ButtonProps {
    className:string;
    content:any;
    getTag?:(e:React.MouseEvent<HTMLButtonElement>,i:number) => void
    dataKey?:string;    
    index?:number;
    activeIndex?:number;
    innerRef?:React.Ref<HTMLButtonElement>;
}

export const Button:React.FC<ButtonProps> = ({ className , content , getTag , dataKey , index , activeIndex , innerRef }) => <motion.button ref={innerRef}  animate={{ opacity: activeIndex == index ? 1 : 0.3, color: activeIndex == index ? "#fff" : "#000" , backgroundColor: activeIndex == index ? '#3B82F6' : '#fff', }} transition={{ type: "spring", stiffness: 200, damping: 15 }} onClick={(e) => getTag &&  getTag(e,index!)} data-key={dataKey} className={`${className}`}>{content}</motion.button>