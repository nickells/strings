/* If you're feeling fancy you can add interactivity 
    to your site with Javascript */

// prints "hi" in the browser's dev tools console
console.log('hi');

const $string = document.getElementsByClassName('string')[0]

const $scene = document.getElementById('scene')

console.log($scene)

class String {
   constructor(){
     this.vel = [0, 0]
     this.acc = [0, 0]
     this.pos = [100, 0]
     this.length = 200
     this.contact = [100, 100]
     
     this.bottom = document.createElementNS("http://www.w3.org/2000/svg", 'line')
     this.bottom.setAttribute('x1', this.pos[0])
     this.bottom.setAttribute('y1', this.pos[1] + this.contact[0])
     this.bottom.setAttribute('x2', 100)
     this.bottom.setAttribute('y2', 200)
     this.bottom.style = "stroke:rgb(0,0,255);stroke-width:2"
     
     this.top = document.createElementNS("http://www.w3.org/2000/svg", 'line')
     this.top.setAttribute('x1', 100)
     this.top.setAttribute('y1', 0)
     this.top.setAttribute('x2', 100)
     this.top.setAttribute('y2', 100)
     this.top.style = "stroke:rgb(255,0,0);stroke-width:2"
     
     
     $scene.appendChild(this.top)
     $scene.appendChild(this.bottom)
   }
  
  
}

new String()