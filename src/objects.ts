import defaultHair from "./assets/alpaca/hair/default.png"
import curls from "./assets/alpaca/hair/curls.png";
import bang from "./assets/alpaca/hair/bang.png";
import short from "./assets/alpaca/hair/short.png"
import elegant from "./assets/alpaca/hair/elegant.png"
import quiff from "./assets/alpaca/hair/quiff.png"
import defaultEar from "./assets/alpaca/ears/default.png"
import backward from "./assets/alpaca/ears/tilt-backward.png"
import forward from "./assets/alpaca/ears/tilt-forward.png"
import defaultEyes from "./assets/alpaca/eyes/default.png"
import angry from "./assets/alpaca/eyes/angry.png"
import naughty from "./assets/alpaca/eyes/naughty.png"
import panda from "./assets/alpaca/eyes/panda.png"
import smart from "./assets/alpaca/eyes/smart.png"
import star from './assets/alpaca/eyes/star.png'
import defaultMouth from "./assets/alpaca/mouth/default.png"
import astonished from "./assets/alpaca/mouth/astonished.png"
import eating from "./assets/alpaca/mouth/eating.png"
import laugh from "./assets/alpaca/mouth/laugh.png"
import tongue from "./assets/alpaca/mouth/tongue.png"
import defaultNeck from './assets/alpaca/neck/default.png'
import forwardNeck from "./assets/alpaca/neck/bend-forward.png"
import backwardNeck from "./assets/alpaca/neck/bend-backward.png"
import thick from "./assets/alpaca/neck/thick.png"
import defaultLeg from "./assets/alpaca/leg/default.png"
import bubbleTea from "./assets/alpaca/leg/bubble-tea.png"
import cookie from "./assets/alpaca/leg/cookie.png"
import console from "./assets/alpaca/leg/game-console.png"
import legForward from "./assets/alpaca/leg/tilt-forward.png"
import legBackward from "./assets/alpaca/leg/tilt-backward.png"
import defaultAccessory from "./assets/alpaca/accessories/headphone.png"
import earrings from "./assets/alpaca/accessories/earings.png"
import flower from "./assets/alpaca/accessories/flower.png"
import glasses from "./assets/alpaca/accessories/glasses.png"
import blue50 from "./assets/alpaca/backgrounds/blue50.png"
import blue60 from "./assets/alpaca/backgrounds/blue60.png"
import blue70 from "./assets/alpaca/backgrounds/blue70.png"
import darkBlue from "./assets/alpaca/backgrounds/darkblue30.png"
import darkBlue50 from "./assets/alpaca/backgrounds/darkblue50.png"
import darkBlue70 from "./assets/alpaca/backgrounds/darkblue70.png"
import green from "./assets/alpaca/backgrounds/green50.png"
import green60 from "./assets/alpaca/backgrounds/green60.png"
import green70 from "./assets/alpaca/backgrounds/green70.png"
import grey from "./assets/alpaca/backgrounds/grey40.png"
import grey70 from "./assets/alpaca/backgrounds/grey70.png"
import grey80 from "./assets/alpaca/backgrounds/grey80.png"
import red from "./assets/alpaca/backgrounds/red50.png"
import red60 from "./assets/alpaca/backgrounds/red60.png"
import red70 from "./assets/alpaca/backgrounds/red70.png"
import yellow from "./assets/alpaca/backgrounds/yellow50.png"
import yellow60 from "./assets/alpaca/backgrounds/yellow60.png"
import yellow70 from "./assets/alpaca/backgrounds/yellow70.png"
const accessory = {
    'Hair': { Default:defaultHair , Curls:curls , Short:short , Bang:bang, Eelegant:elegant , Quiff:quiff},
    'Ear':{ Default:defaultEar , TiltBackward:backward , TiltForward: forward},
    'Eye':{ Default:defaultEyes , Angry:angry , Naughty:naughty, Panda:panda , Smart:smart, Star:star},
    'Mouth':{ Default: defaultMouth , Astonished:astonished, Eating:eating, Laugh:laugh, Tongue:tongue},
    'Neck':{ Default: defaultNeck , ForwardTilt:forwardNeck , BackwardTilt:backwardNeck ,Thick:thick},
    'Leg':{ Default:defaultLeg , BubbleTea:bubbleTea , Cookie:cookie , Console:console , TiltForward:legForward, TiltBackward:legBackward},
    'Accessory':{ Headphones:defaultAccessory , Earrings:earrings, Flower:flower , Glasses:glasses},
    'Background':{ Blue50:blue50 , Blue60:blue60, Blue70:blue70, DarkBlue:darkBlue, DarkBlue50:darkBlue50 , DarkBlue70:darkBlue70 , Green:green, Green60:green60 , Green70:green70 , Grey:grey , Grey70:grey70 , Grey80:grey80 , Red:red , Red60:red60, Red70:red70 , Yellow:yellow , Yellow60:yellow60, Yellow70:yellow70}
} as const


export { accessory }