//Vegetariano?
let vegetariano = prompt ('você é vegetariano? (s/n)')
//opções do nosso lanche 
let pao 
let proteina
let salada
let lanche
let carnes 

if(vegetariano === 's'){
    //menu vegetariano
    pao = Number(prompt('1-gergelin 2- 3queijos 3- italiano'))
    switch (pao) {
        case 1:
            lanche = 'gergelin'            
            break;
        case 2:
            lanche = '3 queijos'            
            break;
        case 3:
            lanche = 'italiano'            
            break;
        default:
            alert('codigo do pão invalido')
            break;
    }
    proteina = Number(prompt('1- Soja 2- Tofu  3- Batata '))
    switch (proteina) {
        case 1:
            lanche += '+ Hambúrguer Soja'            
            break;
        case 2:
            lanche += '+ Hambúrguer Tufo'            
            break;
        case 3:
            lanche += '+ hambúrguer batata'            
            break;
        default:
            alert('codigo da proteina inválido')
            break;
    }
}
   else{
    carnes = Number(prompt('1- Hambúrguer de carne 2- Hambúrguer peixe  3- hambúrguer de costela'))
    switch (carnes) {
        case 1:
            lanche  += '+ Hambúrguer de carne '            
            break;
        case 2:
            lanche  += '+ Hambúrguer peixe'            
            break;
        case 3:
            lanche  += '+ hambúrguer de costela'            
            break;
        default:
            alert('codigo da proteina inválido')
            break;
        
     }
    
    salada = Number(prompt('1- salada normal 2- salada de tomate  3- salada de pepino'))
    switch (salada) {
        case 1:
            lanche += '+ salada normal '            
            break;
        case 2:
            lanche += '+ salada de tomate '            
            break;
        case 3:
            lanche += '+ salada de pepino '            
            break;
        default:
            alert('codigo da proteina inválido')
            break;
    }
    
}

alert('seu lanche é:' + lanche)