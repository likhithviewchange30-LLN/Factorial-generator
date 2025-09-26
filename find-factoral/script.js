const btn = document.getElementById('btn')
btn.addEventListener('click', getfact)

function getfact(){
    const numel = document.getElementById('num')
    const opel = document.getElementById('output')
    let num = Number(numel.value)
    let result = fact(num)
    if(typeof result == 'number'){
        opel.innerHTML = num+'! = '+ result
    }else{
         opel.innerHTML = result
    }
    numel.value = ''
}

function fact(num){
    if(num==0){
        return 1;
    }else if(num>0){
        return num*fact(num-1)
    }else{
        return "not defined!"
    }
}
