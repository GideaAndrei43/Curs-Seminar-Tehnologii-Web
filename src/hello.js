let sayHello=(name)=>{
  return 'Hello '+name
}

console.log(sayHello(process.argv[2]))

let diferite=(s1,s2)=>{
  let c=0
  if(s1.length!==s2.length) return -1
  for(i=0;i<s2.length;i++){
      if(s1[i]!=s2[i]){
        c++
      }
  }
  return c;
}

console.log(diferite("absfaefae","abwafawfa"))

let trad=(a)=>{
  let b=[];
  for(g in a){
    let d=a.pop()
    b.push(d)
  }
  return b;
}
console.log([1,2,324,5])

let inter=(a1,a2)=>{
  let a3=[]
  for(var i=0;i<a1.length;i++){
    
      a3.push(a1[i])
    
      a3.push(a2[i])
    
  }
  return a3;
}

console.log(inter([100,200,300],[1,2,3]))


function change(){
  if(process.argv.length>3){
    console.log('too many')
  }else{
    console.log('good')
    let a=0;
    for(let i=2;i<=arguments[3];i++){
      if(arguments[3]%i==0){
        a++;
      }
    }
    if(a>1){
      console.log('prime')
    }else{
      console.log('not prime')
    }
  }
  return 0;
}

change(2)

function fibo(a){
  let b=1;
  let i=0;
  while(i!==a&&a!==1){
    b=b+b
    i++;
  }
  if(i===0) return 0;
  if(a===1) return 1;
  return b;
}

console.log(fibo(1))

const filterWords=(words,forbidden,minLength)=>{
  const res=words.filter((word)=>{
    if(word!==forbidden&&word.length>=minLength){
      return true
    }else{
      return false;
    }
  })
  return res;
}
console.log(filterWords(['cat','fox','catch','stefam'],'stefam',3))



const mappy=(arr)=>{
  const res=arr.map(a=>a*19/100);
  return res;
}
console.log(mappy([10,20,30,44]))

const oameni=[
  {name:'Ana',age:35},
  {name:'Stefan',age:8},
  {name:'Adriana',age:89}
]

const varste=oameni.map(o=>o.age*23+o.nume+'caca')
console.log(varste);

const pesteOptispe=(oameni)=>{
  const res1=oameni.map((o)=>{
    if(o.age>18){
      return o.age;
    }
  })
  return res1
}


const varianta2Peste18=(oam)=>{
  const res=oam.filter(o=>o>18).reduce((prev,cur)=>{
    return prev+cur
  },0)
  return res;
}

console.log(pesteOptispe(oameni))
console.log(varianta2Peste18([2,64,32,7,23,14,24,6]))

const sumaPeDivizor=(arr,div)=>{
  const res=arr.filter(o=>o%div===0).reduce((prev,res)=>{
    return prev+res;
  },0)
  return res;
}

console.log(sumaPeDivizor([25,4,633,700,65,34,23,12,16,72,23,85],5))

const formatString=(s,...format)=>{
  let modified=s;
  for(let i=0;i<format.length;i++){
    if(modified.indexOf('{'+i+'}')!==-1){
      modified=modified.replace('{'+i+'}',format[i])
    }
  }
  return modified;
}

console.log(formatString('Acest {0} este rapid, dar si {1} este top','om','celalalt','bully'))


const substAdj=(s,...args)=>{
  let mod=s;
  for(let i=0;i<args.length;i++){
    if(mod.indexOf('{'+'substantiv'+'}')!==-1&&args[i].semantica==='substantiv'){
      mod=mod.replace('{'+'substantiv'+'}',args[i].data)
    }
    if(mod.indexOf('{'+'adjectiv'+'}')!==-1&&args[i].semantica==='adjectiv'){
      mod=mod.replace('{'+'adjectiv'+'}',args[i].data)
    }

  }
  return mod;
}

console.log(substAdj('{substantiv} a mers sa-si ia leanul {adjectiv} dar lui {substantiv} {adjectiv} nu i-a placut',
  {semantica:'substantiv',data:'Bogdan'}
  ,{semantica:'adjectiv',data:'dulce'}
  ,{semantica:'substantiv',data:'Mama sa'}
  ,{semantica:'adjectiv',data:'grijulie'}));


  const sample=[1,2,3,4,5]

  const mapa=(arr,transformation)=>{
    const res=[];
    for(const element of arr){
      res.push(transformation(element))
    }
    return res
  }

  console.log(mapa(sample,(x=>x*2)))


  const reduceMy=(arr,operation)=>{
    const res=[];
    for(let i=0;i<arr.length-1;i++){
      res.push(operation(arr[i],arr[i+1]))
    }
    return res;
  }

  console.log(reduceMy(sample,(x,y)=>{return x+y}));

  const dictionary=['the','quick','brown','fox','jumps','over','the','lazy','dog'];

  const sampleText=`
  best
  read
  on
  windy
  nights
  `
  const checkAcrostih=(text,dictionary)=>{
    const candidate=text.split('\n').filter(e=>e).map(e=>e.trim()).map(e=>e[0]).join('');
    return dictionary.indexOf(candidate)!==-1

  }


  console.log(checkAcrostih(sampleText,dictionary))

  const censor=(text,dictionary)=>{
    const res='';
    for(const elem of dictionary){
      if(text.indexOf(elem)!==-1){
        text=text.replace(elem,`${elem[0]}**${elem[elem.length-1]}`)
      }
    }
    return text;
  }

  let texty='fox is not permitted to be on this turf, it jumps over dogs';

  console.log(censor(texty,dictionary))

  const censor2=(text,dict)=>{
    let res=text.split(' ').map(e=>e.trim()).map(o=>{
      for(const el of dict){
        if(o===el){
          o=o[0]+'***'+o[o.length-1];
        }
      }
      return o;
    }).join(' ')
    return res;
  }

  console.log(censor2(texty,dictionary));


  const sortedObj=(arr,key)=>{
    return arr.sort((a,b)=>{
      if(a[key]>b[key]){ return -1}
      else{
        return 1;
      }
    })
    return arr;
  }

  console.log(sortedObj(oameni,"age"));

  console.log(sample.reduce((prev,cur)=>{
    return prev+cur
  },0)/sample.length)