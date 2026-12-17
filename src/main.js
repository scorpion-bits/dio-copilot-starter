import './style.css'
import { Application, Graphics } from 'pixi.js'

const buscar = seletor => document.querySelector(seletor)
const cena = new Application()

await cena.init({width: 760, height: 320, background: '#192f46'})
const quadro = new Graphics().roundRect(280, 60, 200, 200, 32).stroke({width: 4, color: 0x75dec2})
cena.stage.addChild(quadro)
buscar('#cena').append(cena.canvas)
