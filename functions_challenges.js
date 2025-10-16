var prompt = require('prompt-sync')();

// Challenge 01 :

// let tab = [3,5,5];

// function sommeTab(arr){
//     let somme = 0;
//     for(let i = 0 ; i < arr.length ; i++){
//       somme = somme + arr[i];
//     }
//     return console.log(somme);
// }

// sommeTab(tab);


// challenge 02 :

// let tab = [3,10,45,32];

// function maxTableau(arr){
    
//     let max = arr[0];

//     for(let i = 1 ; i < arr.length ; i++){
//         if(max < arr[i]){
//             max = arr[i]
//         }
//     }
//     return console.log('le max sur le tableux est ' + max)
// }

// maxTableau(tab);

// challenge 03 :

// let wordExample  = ['souhayb','souhayb','souhayb','razan'];


// function compterOccurrences(tab, valeur){
//     let counter = 0;
// for(let i = 0 ; i < tab.length ; i++){
// if(tab[i] === valeur){
//     counter++;
// }
// }
//    return console.log(counter);
// }

// compterOccurrences(bb,"razan");

// challenge 04 :

// let tab = [3,10,45,32];

// function inverserTableau(tab){

//     let reverser = [];
//     for(let i = tab.length - 1; i >= 0 ; i--){
// reverser.push(tab[i]);
//     }

//     return console.log(reverser);

// } 

// inverserTableau(tab);

// challenge 05 : 

// let bb = [3,10,45,32];

// function filtrerPairs(tab){
//     let tab2 = [];
//        for(let i = 0 ; i < tab.length ; i++){
//         if(tab[i] % 2 == 0)
//         tab2.push(tab[i]);
//     }
// return console.log(tab2);
// }

// filtrerPairs(bb)

// challenge 06 
// let bb = [1,2,3,2];

//  function produitTableau(tab) {
//  let result = 1 ;
//     for(let i = 0 ; i < tab.length ; i++){
//        result *=  tab[i];
        
//     }
//        return console.log( result);    

//  }

//  produitTableau(bb);

//challenge 07 : 

// let bb = [10,12,10,11];

//  function moyenne(tab) {
//  let somme = 0;
//  let moyenne ;
//     for(let i = 0 ; i < tab.length ; i++){
//        somme +=  tab[i];
        
//     }

//     moyenne = somme / tab.length;
//        return console.log( moyenne);    

//  }

// moyenne(bb);



// challenge 08 : 

// let bb = [10,12,10,11];

//  function doubler(tab){
// let tableDouble = [];
//     for(let i = 0 ; i < tab.length ; i++){
// tableDouble.push(tab[i] * 2);
        
//     }
//     return console.log('new array doubler : ' + tableDouble);
//  }

//  doubler(bb);

//challenge 09 : 

// let t1 = [10,12,10,11];
// let t2 = [15,1,16,81];

// function fusionner(tab1, tab2){
//     let newArray = [];
//     for(let i = 0 ; i < tab1.length ; i++){
//         newArray.push(tab1[i]);
//     }
//     for(let j = 0 ; j < tab2.length ; j++){
//             newArray.push(tab2[j]);
//         }

//         return console.log(newArray)
// }

// fusionner(t1,t2)


//challenge 10 :

//let wordExample  = ['souhayb','souhayb','souhayb','razan'];


//  function supprimerDoublons(arr){
//     let no_doulon = [];

//     for(let i = 0 ; i < arr.length; i++){
//         if(!no_doulon.includes(arr[i])){
//             no_doulon.push(arr[i])
//         }
//     }
//     return console.log(no_doulon)
// };

// supprimerDoublons(wordExample)

// challenge 12 : 

// function tableMultiplication(n){

//     let tab = [];

//     for(let i = 1 ; i < 9 ; i++){
//         tab.push(n * i)
//     }

//     return console.log(tab);
// }

// tableMultiplication(2)


// challenge 12

// let words = ['sami','souhayb','ayoub','jk']; 

// function motsLongs(tabMots, longueur){
// let mot = [];
// for(let i = 0 ; i < tabMots.length ; i++){
//     if(tabMots[i].length >= longueur){
//     mot.push(tabMots[i]);
//     }
// }

// return console.log(mot);
// }


// motsLongs(words,2);