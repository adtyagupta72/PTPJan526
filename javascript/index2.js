~~``// let fruits = ["apple","banana","orange"]
// let index = 0 
// while(index < fruits.length)
// {
//     lle.log(fruits[index])
//     index ++
// }


// let num = 2
// while(num<=20)
// {
//     lensole.log(num)
//     num +=2
// }

// let num = 10 
// while(num>=1)
// {
//     nsole.log(num)
//     numm--
// }


// let isOver = false
// let counter = 1
// do{
//     isOver = !confirm(`[$(counter++)]ccontinue the loop`)
// }
// while(!isOver)

// let condition = false 
// while(condition)
// {
//     console.log("while loop")
// }
// do{
//     console.log("do while")
// }
// while(condition)

// let name = "zeeshan"
// let i = 0
// do
// {
//     console.log(name{i})
//     i++
// }
// while( i < name.length)

// for(let i = 0 ; i<10; i ++)
// {
//     console.log(i)
// }

// i = 0 
// while(i < 10)
// {
//     console.log(i)
//     i ++ 
// }


// let values = [ 10 , 30 , 50 , 100 ]
// let sum =  0 
//  for( let index = 0 ; index < 4 ; index++)
//  {
//     sum += values[index]
//  }
//  console.log(sum)

// let numbers = [2 , 4 , 9 , 10 , 11]
// let evencount = 0 
// for(let index = 0 ; index < numbers.length ; index++)
// {
//     if(numbers[index] % 2 === 0)
//     {
//         evencount++
//     }

// }
//     console.log(evencount)

// let fruits = ["apple ", "mango" , "banana" , "grapes"]
// for(let index = fruits.length-1; index >= 0 ; index--)
// {
//     console.log(fruits[index])
// }

// let values = [ 10 , 50 , 80 , 100]
// for (let index = 0 ; index < values.length ; index ++)
// {
//     console.log(values[index])
// }
// console.log("-----------")

// for (let index = values.length - 1 ; index>=0  ; index --)
// {
//     console.log(values[index])
// }
// console.log("-----------")
// for (let index = 0 ; index < values.length ; index +=2)
// {
//     console.log(values[index])
// }


// let values = [10, 30 , 40 , 50]
// for ( let  element of values  )
// {
//     console.log(element)

// }
// let sum = 0 
// for(let  index = 0 ;  index < values.length ; index++)
// {
//     sum += values[index]

// }
// console.log(sum)


// sum = 0 
// for( let number of values )
// {
//     sum += number
// }
// console.log(sum)


// let cities = [
//     {name : "Newyork" , Populatiuon : 2254},
//     {name : "delhi" , Populatiuon : 1833},
//     {name : "shangai" , Populatiuon : 1633},
//     {name : "london" , Populatiuon : 233},
//     {name : "russia" , Populatiuon : 2}
// ]
// for(let city of cities)
// {
//     if(city.Populatiuon > 202)
//     {
//         console.log(`${city.name} ${city.Populatiuon}`)
//     }
// }


// let fruits = ["apple " , "mango" , "banana"]
// for(let fruit of fruits)
// {
//     console.log(fruit)
// }

// let user =
// {
//     name: "Zeeshan",
//     age: 20,
//     email: "Zeeshangmail.com"

// }
// for (let key in user)
// {
//     console.log(key)
// }
// for (let key in user)
// {
//     console.log(`${key}--${user[key]}`)
// }
// let user =
// {
//     name: "Swati",
//     age: 20
// }
// for(let key in user)
// {
//     console.log(`${key}---${user[key]}`)
// }
// console.log("-----------")

// let names = ["a","b","c"]
// for(let name of names)
// {
//     console.log(name)
// }

// let i = 0
// while(true)
// {
//     console.log(i)
//     i++
//     if(i>=5)
//     {
//         break
//     }
// }
// console.log("------")

// for(let i=0 ; i<10 ; i++)
// {
//     if(i==3 || i == 7)
//     {
//         continue
//     }
//     console.log(i)
// }

// let fruits = ["apple","banana","mango","grapes"]
// for(let i =0; i< fruits.length; i++)
// {
//     if(fruits[i] === "mango")
//     {
//         console.log("mango found at index:" + i)
//         break
//     }
//     console.log("the fruit iterated :" + fruits[i])
// }
  

// for(let i = 1 ; i<=10 ; i++)
// {
//     if(i % 2 !== 0)
//     {
//         continue
//     }
//     console.log(i)
// }

// let temperature
// let sum
// let meanTemp
// temperature = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16]
// sum = 0 
// for(let i = 0 ; i<temperature.length; i++)
// {
//     sum += temperature[i]
// }
// meanTemp = sum / temperature.length
// console.log(`mean: ${meanTemp}`)
// temperature= [17, 16, 14, 12, 10, 10, 10, 11, 13, 14, 15, 17, 22, 27, 29, 29, 27, 26, 24, 21, 19, 18, 17, 16]
// sum = 0
// for(let i = 0 ; i< temperature.length;i++)
// {
//     sum += temperature[i]
// }
// meanTemp = sum / temperature.length
// console.log(`mean: ${meanTemp}`)



// function getMeanTemp()
// {
//     sum = 0
//     for(let i=0 ; i<temperature.length;i++)
//     {
//         sum += temperature[i]
//     }
//     meanTemp = sum/temperature.length
// }
// temperature = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16]
// getMeanTemp()
// console.log(`mean: ${meanTemp}`)


// let name = "Zeeshan"
// showName()
// function showName()
// {
//     console.log(name)
// }

// function getMeanTemp(temperature)
// {
//     sum = 0
//     for(let i=0 ; i<temperature.length;i++)
//     {
//         sum += temperature[i]
//     }
//     return sum / temperature.length
// }
// let result = getMeanTemp([12,13,14])
// console.log(`mean: ${result}`)


// function showMSg()
// {
//     console.log("message 1")
//     return
//     console.log("msg2")
// }
// showMSg()


// function add(first , second)
// {
//     return first + second
// }
// let result = add(5,7)
// console.log(result)
// let names = ["alice" , "mehak" , "Zeeshan"]
// let name = getElement(names , 2)
// console.log(name)

// function getElement(name , index)
// {
//     return name[index]
// }

// function getMeanTemp(temperature)
// {
//     let sum = 0
//     let result
//     for(let i=0 ; i<temperature.length;i++)
//     {
//         sum += temperature[i]
//     }
//     return sum / temperature.length
//     return result
// }
// let day1 = [12, 12, 11, 11, 10, 9, 9, 10, 12, 13, 15, 18, 21, 24, 24, 23, 25, 25, 23, 21, 20, 19, 17, 16]
// console.log(`mean : ${getMeanTemp{day1}}`)

// function add(first , second)
// {
//     return first + second
// }
// let first = 10 , second = 20 , third = 30 , fourth = 40
// console.log(add(first, second))
// console.log(add( second , third))
// console.log(add(third , fourth))

// let a = 100 , b= 200 , c= 300
// function test(a)
// {
//     let b = 10
//     console.log(a)
//      console.log(b)
//       console.log(c)
// }
// test(1)
// console.log(a)
// console.log(b)
//  console.log(c)

// function showMessage(message)
// {
//     console.log(`message${message}`)
// }
// let sm = showMessage
// sm("this Works")
// console.log(typeof sm)

// let a = doNothing()
// {
//     return undefined
// }

//  a = doNothing()
// let b = doNothing
// console.log(a)
// console.log(typeof a )
// console.log(b)
// console.log(typeof b )

// function add(a,b)
// {
//     return a+b
// }
// function multiply(a,b)
// {
//     return a*b
// }
// function operation(func,first,second)
// {
//     return func(first , second)
// }
// console.log(operation(add,10,20))
// console.log(operation(multiply,10,20))

// let myAdd = function(a,b)
// {
//     return a+b
// }
// console.log(myAdd)
// console.log(typeof myAdd)
// console.log(myAdd(20,40))

// let myAdd = function add(a,b)
// {
//     return a+b
// }
// console.log(myAdd)
// console.log(typeof myAdd)
// console.log(myAdd(30,40))

// function add(a,b)  //func expression
// {
//    return a + b
// }
// myAdd = add
// console.log(myAdd(18,20))
// console.log(add(10,20))


// let myAdd = function(a,b)
// {
//     return a+b
// }
// console.log(myAdd(10,20))

// function operation(func,first,second)
// {
//     return func(first,second)
// }
// myAdd = function(a,b)
// {
//     return a+b
// }
// console.log(operation(myAdd,10,20))
// console.log(operation(function(a,b)
// {
//     return a+b
// },10,20))

//  function getMeanTemp(temperatures)
// {
//     if(!(temperatures instanceof Array))
//     {
//         return "INVALID INPUT"
//     }
//     let sum = 0
//     for(let i = 0; i<temperatures.length; i++)
//     {
//         sum+=temperatures[i]
//     }
//     return sum / temperatures.length
// }
// console.log(getMeanTemp([10,20,30]))
// console.log(getMeanTemp("not an nso"))


// function add(a,b)
// {
//     if(typeof a !== "number" || typeof b !== "number")
//     {
//         return "INVALID INPUT"
//     }
//     return a+b
// }
// console.log(add(5,8))
// console.log(add("5",8))

// let inner = function()
// {
//     console.log("inner 1")
// }
// let outer = function(callback)
// {
//     console.log("outer 1")
//     callback()
//     console.log("outer 2")
// }
// console.log("test 1")
// outer(inner)
// console.log("test2")

// let fruits=["apple","banana","kiwi"]
// const animateAll = (animate)
// {
//     setTimeout ((){
//         animate(fruits[0])
//         setTimeout(( ){
//             animate(fruits[1])
//             setInterval((){
//                 animate(fruits[2])

//             },1000)
//         },1000)
//     },1000)
   
// }
//  const animate=(fruit)
// {
//     console.log("animating", fruit)
// }
// animateAll(animate)

// console.log("start")
// setTimeout(function()
// {
//   console.log("this runs 1 sec")
// },1000)
// console.log("STOPPeD")


// let counter = 0
// let intervalId = setInterval(function()
// {
//     console.log("repeat", ++counter)
// },1000)
// setTimeout(function()
// {
//     clearInterval(intervalId)
//     console.log("STOPPED")
// },5500)

// let inner = function()
// {
//     console.log("inner 1")
// }
// let outer = function(callback)
// {
//     console.log("outer 1")
//     let timerId = setInterval(callback , 1000)
//     console.log("outer2")
//     setTimeout(function()
// {
//     clearInterval(timerId)
// },5500)
// }
// console.log("test 1")
// outer(inner)
// console.log("test 2")

// let add = function(a,b)
// {
//     return a + b
// }
// let add = (a,b) => a+b // arrow function
// console.log(add(18,20))


// function factorial(n)
// {
//     return n > 1? n * iial(n-1):1
// }
// let factorial = n => n > 1? n * factorial(n-1):1  //arrow function

// console.log(factorial(5))


//foreach

// let names = ["alice " ,"bob","john"]
// function showName(element)
// {
//     console.log("name:",element)
// }
// names.forEach(showName)

//arrow function

// let greet = () => console.log("hello")
// greet()

// let square = x => x*x
// console.log(square(5))

// let multiply = (a,b) => a*b
// console.log(multiply(4,3))

 // iteration 
// function factorial (n)
// {
//     let result = 1
//     while(n> 1)
//     {
//         result *= n
//         n--
//     }
//     return result
// }
// console.log(factorial(6))

// function factorial (n)
// {
//     let result = 1
//     for(let i = 2 ; i<= n ; i++)
//     {
//         result += i
//     }
//     return result
// }
// console.log(factorial(6))

//curring

//  function Sum(a)
// {
//     return function(b)
//     {
//         return function(c)
//         {
//             return a + b + c 
//         }
//     }
// }
// console.log(Sum(3)(4)(5))

//note
// console.log(sum(30))   => // [function(anonymous)]
// console.log(sum(30) (20))  =>  // [function(anonymous)]


// class Mixer
// {
//     constructor (name)
//     {
//         this.name = name
//     }
//     async start()
//     {
//         console.log("Start:",this.name)
//         setTimeout (()=>
//         {
//             console.log("inside Timeout:", this.name)
//         },1000)
//         await new Promise((resolve) => setTimeout(resolve,500))
//         console.log("after Await:", this.name)
//     }
// }
// const mixer = new Mixer("MixerTest")
// mixer.start()


// class DataHandler 
// {
//     constructor(data)
//     {

//     this.data = data
//     console.log("Property from Constructor:", this.data)
//     }
//     async processData()
//     {
//         console.log("processing:", this.data)
//         await Promise.resolve()
//         console.log("procesed", this.data.toUpperCase())
//     }

// }
// const handler = new DataHandler("async")
// const boundProcess = handler.processData.bind({data : "boundData"})
// boundProcess()


// try
// {
//     console.log("abc")
//      conole.log("abc")
// }
// catch(error){

//     console.log(error.message)
// }


// try 
// {
//     console.log("start")
//     conole.log("OOPs")
//     console.log("This wont rum")
// }
// catch(error)
// {
//     console.log("error catched")
//     console.log(error.message)

// }
// console.log("Continue")


// let X = prompt("Enter 1st No:")
// let Y = prompt("Enter 2nd No:")
// let x = number(X)
// let y = number(y)
// if(numbeer.isFinite(x) && number.isFinite(y) && y !==0)
// {
//     console.log(x/y)
// }
// else{
//     console.log("incorrect arguments")
// }

// let a = b

// const SomeCOnst = 5
// SomeCOnst = 7

// let someNum = 10 
// sumNum.length()

// let value = -1 
// if(value < 0)
// {
//     throw new RangeError("Value must be negative")
// }
//   let test1 = Array(10)
//   console.log(test1.length)
//   let test2 = Array(-1)
//   console.log(test2.length)


// try 
// {
//     a = b
// }
// catch(error)
// {
//     console.log("caught REference error"+ error)
// }
// console.log("HAndled exception")

// try 
// {
//     let num = 42
//     num()
      
// }
// catch(error)
// {
//      let result = error instanceof ReferenceError
//        console.log(result)
//     console.log("Caught a type error"+ error.message)
// }


// let b = 30
// try 
// {
//     let a = b
//     let num = 42
//     num()
      
// }
// catch(error)
// {
//     console.log("caught" + error)
//      let result = error instanceof ReferenceError
//        console.log(result)
//     if(error instanceof ReferenecError)
//     {
//         console.log("This is first Line")
//     }
//     else(error instanceof TypeError)
//     {
// console.log("this is second lkine")
//     }
   
// }



// try 
// {
//     a = 5
// }
// finally{
//     console.log(a)
// }

// console.log(a)

// let a = 10 
// try{
//     a=b
// }

// catch(error)
// {
//     console.log("An error" + error)
// }
// finally 
// {
//     console.log("finally")
// }
// console.log(a)


// let a = 10
// try{
//     a = b
// }
// catch(error)
// {
//     try{
//         console.log(b)
//     }
//     catch
//     {
//         console.log("second catch")
//     }
// }
// finally{
//     console.log("finally")
// }


// console.log("start")
// throw 100
// console.log("end")

// console.log("start")
// try{
//     throw 100
// }
// catch(error)
// {
//     console.log(error)
// }
// console.log("end")


// function factorial(n)
// {
//     if(n>20)
//     {
//         throw new RangeError("Max value 20")

//     }
//     let result = 1
//     for(; n>1 ; n--)
//     {
//         result = result * n
//     }
//     return result
// }
// input = 0
// try
// {

//     input = 3
//     console.log(factorial(input))
//      input = 5
//     console.log(factorial(input))
//      input = 8
//     console.log(factorial(input))
//      input = 20
//     console.log(factorial(input))
//      input = 1000
//     console.log(factorial(input))
// }
// catch(error)
// {
//     console.log("Error dectected for:", input , "\n error is:", error)
// }

// function largest(a,b,c)
// {
//     if(a>b && a>c)
//     {
//         return a
//     }
//     else if (b>c && b> a)
//     {
//         return b
//     }
//     else
//     {
//         return c
//     }
// }
// console.log("before debugging")
// debuggerconsole.log("after debugging")
// console.log((1,1,2))
// console.log((1,2,3))
// console.log((3,2,1))
// console.log((2,2,3))

// console.time()
// console.log("test console")
// for(let count = 0 ; count <999999999; count++)
// {
//     let a = 10
//     let b = 20
//     let c = a+b
// }
// console.timeEnd()

// let part = 0
// console.log("lebinitz")
// for ( let k = 0 ; k < 10000000; k++)
// {
//     // part = part + ((-1) ** k) /( 2*k+1)
//     part = part + (k % 2? -1 : 1) / (2* k + 1)
// }
// console.timeEnd("lebinitz")
// let pi = part *4
// console.log(pi)

// let contact = {}
// contact.tel = "23415627"
// console.log(contact.tel)
// console.log(contact)

// let cont = 
//  {
//      "first name" : "zeeshan",
//         1 :"one",
//         lastname : "siddiqui"
//  }
//  console.log(cont)
//  console.log(cont["first name"])
// console.log(cont[1])
// console.log(cont.lastname)
// console.log(cont["lastname"])
// let name = "lastname"
// console.log(cont.name)
// console.log(cont[name])

// let contact =
// {
//     email_1 :"Ronald@gmail.com",
//      email_2 :"zeeshan@gmail.com"
// }
// for (let i = 1 ; i <= 5 ; i++)
// {
//     let key = "email_" + i
//     if(key in contact)
//     {
//         console.log(key + "=>" + contact[key])
//     }
//     else{
//           console.log(key+ "somthing")
//           contact[key] = "something"
//     }
// }
// console.log(contact)
 
// let test= {
//     nr : 10 ,
//     b: false ,
//     str : "hiii",
//     arr:[23,14,11],
//     obj:{
//         x:20,
//         y:30
//     },
//     fn: function(arg) {console.log(arg)}

// }

// console.log("number", test.nr)
// console.log("bool", test.b)
// console.log("string", test.str)
// console.log(",", test.arr)
// console.log("number", test.arr[0])
// console.log("number", testarr.[1])
// console.log("number", test.arr[2])
// console.log("number", test.obj)
// console.log("number", test.obj.x)
// console.log("number", test.obj.y)
// console.log("func", test.obj.fn)


// let point =
// {
//     x : 0,
//     y : 0,
//     horizontal : function(distance)
//     {
//         this.x = this.x + distance
//     },
//     vertical : function(distance)
//     {
//         this.y = this.y + distance
//     },
//     getCurrent : function()
//     {
//         console.log("X: ", this.x)
//         console.log("Y: ", this.y)
//     }

// }

// point.x = 10
// point.y = 20
// point.getCurrent()
// point.horizontal(30)
// point.getCurrent()
// point.vertical(20)
// point.getCurrent()

// point.distance = point.x - point.y
// console.log("point: ", point)
// checkproperty("distance")
// point.distance = "0"
// console.log("POint:" , point)

// function checkproperty(property)
// {
//     if(property in point)
//     {
//         console.log(property ,"is present")
//     }
//     else
//         {
//           console.log(property ,"is not present")
//     }
// }


// if(point && point.otherMatrics)
// {
//     console.log(point.otherMatrics.area)
// }
// else
//     console.log("mot possible to access other matricss")

// function temp(temperatures)
// {
//     let sum = 0 ;
//     for(let i = 0 ; i < temperatures.length; i++)
//     {
//         sum += temperatures[i]
//     }
//      console.log(sum/temperatures.length)

// }

// day1 = [5,5,10,20,10]
// temp(day1)

// function name(str)
// {
   
//     for(let i=0;i<str.length;i++)
//     {
//      console.log(str[i])
        
//     }
    
// }
// name("zeeshan")

// function name(str)
// {
   
//     for(let i=0;i<str.length;i++)
//     {
//      result+=(str[i])
        
//     }
    
// }
// name("zeeshan")


// const obj = 
// {
//     tel : 35267364784 ,
//     email : "ZEEshan@gmail.com"
// }
// for (key in obj)
// {
// console.log("contact"+ key + "=" + obj[key])
// }

// console.log(Object.keys(obj))

// obj.add = "Sitapur"
// obj.name = "zeeshan"
// console.log(obj)

// var point1 = {x:10 ,y : 20}
// var point2 = {x:10 ,y : 20}
// console.log(point1 === point2)
// console.log(point1 == point2)
// point1 = point2
// console.log(point1 === point2)
// console.log(point1 == point2)
// console.log(point1)
// console.log(point2)
// point1.z= 30
// console.log(point1)
// console.log(point2)

// let point0 = {x:10 , y:20}
// let point1 = point0
// let point2 = {}
// Object.assign(point2 , point0 , {z:300})
// console.log(point2.x)
// console.log(point2.y)
// console.log(point2.z)
// console.log(point1 === point2)
// console.log(point2 === point0)
// console.log(point1 === point0)
// console.log(point1)
// console.log(point2)
// console.log(point0)

// let le = [11,21,23,34,45]
// let obj = {
//     a : 1 ,
//     b : 2 ,
//     c : 3
// }
//  myFun(...l)
//  function myFun(a,b,c,d,e)
//  {
//     console.log(a)
//       console.log(b)
//         console.log(c)
//           console.log(d)
//             console.log(e)
// }
// let name = "zeeshan"
// function greet()
// {
//   console.log("hello, whatsup?")
// }
// greet()

// let point0 = {
//     x : 10,
//     y: 20
// }
//  let point2 =
//  {
//     ...point0
//  }

//  let point3 = 
//  {
//     ...point0 , z : 100
//  }

//  console.log("point0", point0)
//   console.log("point2", point2)
//   console.log(point0 === point2)
//   point2 = point0
//   console.log(point0 === point2)
//   console.log("point3", point3)
//   let point4 = {...point3, z:200 ,color:red}
//   console.log("point4" , point4)

// let circle1 = 
// {
//     radius : 100,
//     center=
//     {
//         x : 100 ,
//         y : 200
//     }


// }

// let circle2 = {...circle1}
// circle1.radius = 200
// circle1.center.x = 200
// console.log(circle2.radius)
// console.log(circle2.center.x )
// console.log(circle1 === circle2)
// console.log(circle1.center === circle2)

// let deepClone = function(obj)
// {
//     let newOBJ = {...obj}
//     for(property in newObj)
//     {
//         if(typeof newOBJ[property] === "object")
//         {
//             newOBJ[property] = deepClone(newOBJ[property])
//         }
//     }
//     return newOBJ
// }

// let circlecopy = deepClone(circle)
// console.log(circleCopy === circle1)

// let circle = 
// {
//     radius: 100,
//     center:
//     {
//         x:0,
//         y:0
//     },
//     // getType: function()
//     // {
//     //     return "square"
//     // }
//     getType()
//     {
//         // console.log(this.radius)
//         // return "abc"
//         return ( typeof this.radius === "number" ) ?  "circle" : "unknown"
//     }
// }
// // console.log("Method Calling:" , circle.getType())
// // console.log("method Calling:"  , circle["getType"]())
// // console.log("method Calling:"  , circle["getType"])

// let figure = {...circle}
// delete circle.radius
// console.log(figure.radius)
// console.log(figure.getType())
   

// let circle = 
// {
//      radius: 100,
//      x:100,
//      y:20,
//     center:
//     {
//         x:0,
//         y:0,
//         show()
//         {
//             console.log(`${this.x},${this.y}`)
//         }
//     },
//     show()
//     {
//     console.log(`${this.x},${this.y}`)
//     }
   
// }
// circle.center.show()
// circle.show()


// let user = {
//     name:"divya",
//     city:"bhopal",
//     address:
//     {
//         city:"indore",
//         showCity()
//         {
//             console.log("City:",this.city)
//         }
//     },
//     showCity()
//     {
//         console.log("city :",this.city)
//     }
// }

// user.address.showCity()
// user.showCity()

// let contact = 
// {
//     _tel : 8090624224,
//     get tel()
//     {
//         console.log("Getter is called")
//         return this._tel
//     },
//     set tel(t)
//     {
//         if(t !== ""){
//         this._tel = t
//         }
//         else{
//             console.log("blank not allowed")
//         }
//     }
// }
// console.log(contact.tel)
// contact.tel = "90909374894"
// contact.tel = ""
// console.log(contact.tel)


let contact = 
{
    _age : 36, 
    firstName : "zeeshan",
    lastName : "Siddiqui",
    get fullName()
    {
        return `${this.firstName} ${this.lastName}` 
    },
    get age()
    {
        return this._age
    },
    set age(a)
    {
        if(a>0)
        {
            this._age = a
        }
    }
}
// console.log(contact.fullName)
// contact.age = -20
// console.log(contact.age)
// contact.age = 18
// console.log(contact.age)

// console.log(Object.getOwnPropertyDescriptor(contact,"firstName"))
// console.log("-------------")
// for(key in contact)
// {
//     console.log(key + "-->" + contact[key])
// }
// console.log("-->")
// Object.defineProperty(contact , "_age",
// {
//     value : 36,
//     Writable:true,
//     enumerable:false,
//     configurable:true
// })

// Object.defineProperty(contact , "firstName",
// {
//     value : "david",
//     Writable:true,
//     enumerable:false,
//     configurable:true
// })
// for(key in contact)
// {
//     console.log(contact[key])
// }



// Object.defineProperty(contact , "_age",
// {
//     value : contact._age,
//     Writable:false,
//     enumerable:false,
//     configurable:true
// })
// // console.log(contact)
// // console.log(contact._age)
// // contact._age = 100
// // contact.age = 100
// // console.log(contact._age)
// // console.log(contact)

// // let enuKeys = Object.keys(contact)
// // let allKeys = Object.getOwnPropertyNames(contact)
// // console.log("enukey:", enuKeys)
// // console.log("allkeys:", allKeys)

// // Object.preventExtensions(contact)
// // contact.gender = "Male"
// // console.log(contact)

// // // Object.seal(contact)
// // delete contact.gender
// // console.log(contact)

// // // Object.freeze(contact)
// // contact.gender = "M"
// // console.log(contact)


// // let createPoint = function(x,y)
// // {
// //     let obj = {}
// //     obj.x = x
// //     obj.y = y 
// //     return obj
// // }


// // let createPoint = (x,y) => ({x,y})
// // let point1 = createPoint(1,1)
// // let point2 = createPoint(2,2)

// // nsonsole.log(point1.xnsole.log(point2.x)
// // console.log("poin1:", point1 )
// // console.log("poin2:", point2 )


// let createColoredPoint = function(x,y,color)
// {
//     let _info = "....objectUnderConst"
//     let _color = color
//     console.log(_info)
//     return
//     {
//         x,
//         y,
//         getColor()
//     {
//         return _color
//     }
//     }
// }

// let colorpoint1 = createColoredPoint(1,1,"red")
// let colorpoint2 = createColoredPoint(1,2,"green")
// console.log(colorpoint1.getColor())
// console.log(colorpoint2.getColor())
// console.log(colorpoint1._Color)





// let ColoredPoint = function(x,y,color)
// {
//     let _info = "....objectUnderConst"
//     let _color = color
//     console.log(_info)
   
//     this.x = x 
//     this.y = y
//     this.getColor = function(){return _color}
// }

// let colorpoint1 = new ColoredPoint(1,1,"red")
// let colorpoint2 = new ColoredPoint(1,2,"green")
// console.log(colorpoint1.getColor())
// console.log(colorpoint2.getColor())
// // console.log(colorpoint1._color)

// console.log("coloredpoint1",colorpoint1.constructor.name )
// console.log("type:",typeof colorpoint1.constructor )

// let a = {}
// console.log("coloredpoint1",a.constructor.name )
// console.log("type:",typeof a.constructor )

// let emptyObj = new Object()
// console.log(emptyObj.constructor.name)
// let anotherEmptyObj = {}
// console.log(anotherEmptyObj.constructor.name)


// let reallyEmptyObj = Object.create(null)
// // console.log(reallyEmptyObj.constructor.name)
// console.log(typeof reallyEmptyObj.constructor)

// let myNewObj = 
// {
//     a:10
// }
// let derivedEmptyObj = Object.create(myNewObj)
//  console.log(derivedEmptyObj.constructor.name)
//   console.log( typeof derivedEmptyObj.constructor)
//   console.log("derivedObj",derivedEmptyObj.a)

// let point = {x:0,y:0}
// let coloredPoint = {color: "red"}
// console.log("coloredPointproto" ,coloredPoint.__proto__ )
// coloredPoint.__proto__ = point
// console.log(Object.getOwnPropertyNames(coloredPoint))
// console.log(coloredPoint.color)
// console.log(coloredPoint.x)

// coloredPoint.x = 100
// console.log(coloredPoint.x)
// console.log(point.x)
// console.log(Object.getOwnPropertyNames(coloredPoint))

// point.y = 200
// console.log(coloredPoint.y)
// console.log(point.y)

// figure = 
// {
//     getType: function()
//     {
//         return this.type ? this.type : "unknown"
//     }
// }

// let circle = 
// {
//     type : "circle",
//     center:{x:0,y:0},
//     radius: 100
// }
// // circle.__proto__ = figure
// // console.log(figure.getType())
// // console.log(circle.getType())

// Object.setPrototypeOf(circle, figure)
// let proto = Object.getPrototypeOf(circle)
// console.log(circle.getType())

// let circle = Object.create(figure)
// circle.type = "circle"
// circle.center = {x:0 , y :0}
// circle.radius = 100
// console.log(circle.getType())

// let Figure = function()
// {
//     this.getType = function()
//     {
//         return this.type ? this.type : "unknown"
//     }
// }
// let figure = new Figure

// let Circle = function(center , radius)
// {
//     this.type = "circle"
//     this.center = center
//     this.radius - radius
// }
// Circle.prototype = figure

// let circle1 = new Circle({x:0,y:0},10)
// let circle2 = new Circle({x:100,y:100},100)

// let Triangle = function(v1,v2,v3)
// {
//     this.type = "triangle"
//     this.vertices = [v1 , v2 , v3]
  
// }
// Triangle.prototype = figure
// let triangle1 = new Triangle({x:0,y:0},{x:50,y:50},{x:100,y:100})
// console.log(circle1.getType())
// console.log(triangle1.getType())

// Circle.prototype.hi= function(){console.log("hii")}

// circle1.hi()
// figure.hi()
// triangle1.hi()

// let testString = new String("uni dri toe")
// console.log(testString.length)
// String.prototype.hi = function()
// {
//     console.log("hii")
// }
// console.log(testString.hi())


// class Student
// {
//     name 
//     age
//     gender
//     rollNumber

//     constructor(name,age,gender,rollNumber)
//     {
//         console.log("const called")
//         this.name = name
//          this.age = age 
//           this.gender = gender 
//            this.rollNumber = rollNumber 
//     }

//     print()
//     {
//         console.log(this.name)
//         console.log(this.age )
//         console.log(this.gender)
//         console.log(this.rollNumber)
//     }
// }
// console.log("creating object")
// let zee = new Student("zee",12,"male",2344)
// console.log("end object")
// console.log(zee)

// zee.name = "Zeeshan"
// zee.age = 21
// zee.gender = "male"
// zee.rollNumber = 234

// console.log(zee)

// class vehicle
// {
//     transportable
//     weight
//     capacity
//     color
// }

// class Motorbike extends vehicle{
//     maxSpeed
//      fuelType
//      peopleCapacity
//      average
// }
// class Car extends vehicle{
//     maxSpeed
//     gears
//     canReverse
//     fuelType
// }

// let vehical = new vehicle()
// console.log(vehical)

// let motorBike = new Motorbike()
// console.log(motorBike)

// let car = new Car ()
// console.log( car)

// let Vehicle= function(id,latitude,longitude)
// {
//     // let{id,latitude,longitude}= initialisedData
//     this.setPosition = function(latitude , longitude)
//     {
//         this.time = Date.now()
//         this.longitude = longitude
//         this.latitude = latitude
//     }
//     this.id = id
//     this.status = "unavailable"
//     this.setPosition(latitude,longitude)
// }

// let vehical2 = new Vehicle({id:12,latitude:23.65433,longitude:34.76654})
// console.log(vehical2)

// class AlmostEmptyClass{
//     constructor(sth)
//     {
//         console.log(sth)
//     }
//     sayHi()
//     {
//         console.log("hi")
//     }
// }
// let almostemptyobject = new AlmostEmptyClass(120)
// almostemptyobject.sayHi()

// class Vehicle  {
//     status = "unavailable"
//       #longitude
//      #latitude
//     constructor({id,latitude,longitude})
//     {
       
//         this.id = id
//     this.setPosition= ({latitude,longitude})
   
//     }
//      setPosition = function({latitude,longitude})
//         {
//             this.time = Date.now()
//          this.#longitude = longitude
//         this.#latitude = latitude
//         }
//         getPositon = function()
//         {
//             return{
//                 latitude:this.#latitude,
//                 longitude:this.#longitude
//             }
//         }
// }
// let vehicle1 = new Vehicle({id:"alsd",latitude:56.78353,longitude:453637})
// let vehicle2 = new Vehicle({id:"als1",latitude:56.353,longitude:7})
// console.log(vehicle1)
// console.log(vehicle2)

// function namedfunction()
// {
//     console.log("i'm named")
// }
// let anonymous = function()
// {
//     console.log("i am bit anonymous ")

// }
// let notExactlyAnonymous = function anotherNamedFunction()
// {
//     console.log("i am confused")
// }

// namedfunction()
// anonymous()
// notExactlyAnonymous()

// let AlmostEmptyClass = class {
//     constructor(sth)
//     {
//         console.log(sth)
//     }
//     sayHi()
//     {
//         console.log("hi")
//     }
// }
// let almostemptyobject = new AlmostEmptyClass(120)
// almostemptyobject.sayHi()

// console.log(almostemptyobject instanceof AlmostEmptyClass )
// console.log(almostemptyobject instanceof String )
// let str = new String("test")
// console.log(str instanceof String )

//  class Vehicle  {
//     constructor({id,latitude,longitude})
//     {
       
//         this.id = id
//     this.status = "unavailable"
//     //  set position(latitude,longitude)
//     }
//      set position ({latitude,longitude})
//         {
//             this.time = Date.now()
//          this.longitude = longitude
//         this.latitude = latitude
//         }
//         get position ()
//         {
//             return{
//                 latitude:this.latitude,
//                 longitude:this.longitude
//             }
//         }
        
// }
// let vehicle1 = new Vehicle({id:"alsd",latitude:56.78353,longitude:453637})
// let vehicle2 = new Vehicle({id:"als1",latitude:56.353,longitude:7})
// console.log(vehicle1)
// console.log(vehicle2)

// class Bus extends Vehicle{
//     constructor({seats , id , latitude , longitude})
//     {
//         super({id,latitude,longitude})
//         this.seats = seats
//     }
// }
// let bus = new Bus({seats:4, longitude:67.987,latitude:78.67,id:89})
// console.log(bus.id)
// console.log(bus.seats)

// let AlmostEmptyClass = class {
//     constructor(sth)
//     {
//         console.log(sth)
//     }
//     sayHi()
//     {
//         console.log("hi")
//     }
// }

// class Extentedclass extends AlmostEmptyClass
// {
//     constructor(name)
//     {
//         super("i am super")
//         this.name = name
//     }
//     sayHi()
//     {
//         console.log(`hi ${this.name }`)
//     }
//     newHi()
//     {
//         this.sayHi()
//     }
//     oldHi()
//     {
//         super.sayHi()
//     }
// }
// let obj = new Extentedclass("zee")
// obj.sayHi()
// obj.newHi()
// obj.oldHi()

// let AlmosatEmpty = function(sth)
// {
//     console.log(sth)
//     this.sayHi = function()
//     {
//         console.log("hiii")
//     }
// }

// class EntebdedClass extends AlmosatEmpty
// {
//     constructor(name)
//     {
//         super("i'm super")
//         this.name = name
//     }
//     sayHi()
//     {
//         console.log(`hii ${name}`)
//     }
// }

// let obj = new EntebdedClass("zeeshan")
// obj.sayHi()


// class AlmostEmpty 
// {
//     constructor(sth)
//     {
//         console.log(sth)
//     }
//     sayHi()
//     {
//         console.log("hi")
//     }
//     static sayHello()
//     {
//         console.log("hello!")
//     }
// }

 
// let AlmostEmptyobj = new AlmostEmpty(120)
// AlmostEmptyobj.sayHi()
// AlmostEmpty.sayHello()

// class Vehicle  {
//     status = "unavailable"
//       #longitude
//      #latitude
//     constructor({id,latitude,longitude})
//     {
       
//         this.id = id
//     this.setPosition= ({latitude,longitude})
   
//     }
//      setPosition = function({latitude,longitude})
//         {
//             this.time = Date.now()
//          this.#longitude = longitude
//         this.#latitude = latitude
//         }
//         getPositon = function()
//         {
//             return{
//                 latitude:this.#latitude,
//                 longitude:this.#longitude
//             }
//         }
//         static isSameId(v1 , v2)
//         {
//             return v1.id === v2.id
//         }
// }
// let vehicle1 = new Vehicle({id:"alsd",latitude:56.78353,longitude:453637})
// let vehicle2  = new Vehicle({id:"als1",latitude:56.353,longitude:7})
// console.log(Vehicle.isSameId(vehicle1 ,vehicle1))
// console.log(vehicle2)

// class Student
// {
//     name 
//     age
//     gender
//     rollNumber
//     static count = 0
//     constructor(name,age,gender,rollNumber)
//     {
//         console.log("const called")
//         this.name = name
//          this.age = age 
//           this.gender = gender 
//            this.rollNumber = rollNumber 
//            Student.count++
//     }

//     print()
//     {
//         console.log(this.name)
//         console.log(this.age )
//         console.log(this.gender)
//         console.log(this.rollNumber)
//     }
// }
// console.log("creating object")
// console.log(Student.count)
// let zeeshan = new Student("zee",12,"male",2344)
// let adtya = new Student ( "adt","13" ,"male",2345)
// let nirbhay= new Student ( "nitt","14" ,"male",2346)
// console.log(Student.count)

// let Test = function(arg)
// {
//     this.arg = arg
//     console.log(this.arg)
// }
// Test.prototype.showsth = function()
// {
//     console.log("i am proto")
// }
// Test.showsth = function()
// {
//     console.log("hii i am static")
// }

// let test = new Test ("hello")
// test.showsth()
// Test.showsth()
// console.log(test instanceof Test)

// let fact = (n) => { return n>1? n * fact(n-1):1}

// console.log(fact(5))

// let n = new Number(123.456)
// console.log("n:",n)
// let fixed = n.toFixed(1)
// console.log("fixed:",fixed)
// let test1 = Number.isInteger(100)
// console.log("test1",test1)
// let test2 = n.isInteger(100)
// console.log("test2",test2)

// let strObj = new String("Do bats eat cats? ")
// console.log(typeof(strObj))
// console.log(strObj.length)
// let words = strObj.split(" ")
// console.log(words[0])

// let str = new String("Do bats eat cats? ")
// console.log(typeof(str))
// console.log(str.length)
//  words = str.split(" ")
// console.log(words[0])

// let boolObj1 = new Boolean(false)
// let boolObj2 = new Boolean(true)
// let str1 = boolObj1.toString()
// let bool2 = boolObj2.valueOf()
// console.log(`boolObj1: ${typeof boolObj1 }: ${ boolObj1}`)
// console.log(`boolObj2: ${typeof boolObj2 }: ${ boolObj2}`)
// console.log(`str1: ${typeof str1}: ${str1}`)
// console.log(`bool2: ${typeof bool2}: ${bool2}`)

// let bool1 = false
// str1 = bool1.toString()
// bool2 = bool1.valueOf()
// console.log(`bool1: ${typeof bool1}: ${bool1}`)
// console.log(`str1: ${typeof str1}: ${str1}`)


// let bool1 = Boolean(false)
// let bool2 = Boolean(1)
// let bool3 = Boolean("")

// console.log(`bool1: ${typeof bool1 }: ${ bool1}`)
// console.log(`bool2: ${typeof bool2 }: ${ bool2}`)
// console.log(`bool3: ${typeof bool3 }: ${ bool3}`)

// console.log(0.2 + 0.1 )
// console.log(0.2 + 0.1 === 0.3 )
// console.log(0.2 + 0.1 == 0.3 )

// console.log(typeof (0.2+0.3).toFixed(1))
// console.log( (0.2+0.3).toFixed(1))
// console.log(Number(typeof (0.2+0.3).toFixed(1)))
// console.log( Number((0.2+0.3).toFixed(1)))

// let a = 10
// let b = 0X10
// let c = 0o10
// let d = 0b10
// console.log(a)
// console.log(b)
// console.log(c)
// console.log(d)
// let x = 0.3
// let y = 0.6
// console.log(x+y)
// console.log((x+y).toFixed(1))
// console.log(x/0)
// console.log(x/"abc")

// let str1 =(11).toString()
// let str2 =(11).toString(16)
// console.log(str1)
// console.log(str2)

// let number1 = new Number()
// let number2 = new Number(100)
// let number3 = new Number("200")
// let number4 = new Number("abcd")
// let number5 = new Number(9e10000)
// console.log(typeof number4)
// console.log(number4)

// function test() {
//   console.log("Step 1");
//   return "Done";   // ye sirf value return karega
// }

// console.log(test());  // yaha "Done" print hoga

// let a = 12345
// console.log(a.toExponential())
// console.log(a.toExponential(1))
// let nr1 = 10.55
// console.log(nr1.toFixed(1))
// console.log(nr1.toFixed(2))
// console.log(nr1.toFixed(3))
// let nr2 = 2.55
// console.log(nr2.toFixed(1))
// console.log(nr2.toFixed(20))
// console.log(((nr2 * 10).toFixed(0)/10))


// let nr = 12345.789
// console.log(nr.toLocaleString("en-GB"))
// console.log(nr.toLocaleString("fr-FR"))
// console.log(nr.toLocaleString("de-DE"))
// console.log(nr.toLocaleString("es-ES",{
// style:"currency",
// currency:"INR"
// }))

// console.log(nr.toLocaleString("hi-IN"))

// console.log(Number.MAX_VALUE)

// console.log(Number.MIN_VALUE)

// console.log(Number.MAX_SAFE_INTEGER)

// console.log(Number.MIN_SAFE_INTEGER)

// console.log(Number.isInteger("123"))
// console.log(Number.isInteger(123))
// console.log(Number.isInteger(true))
// console.log(Number.isInteger("abc"))

// console.log(Number.isSafeInteger("9007199254740991"))
// console.log(Number.isSafeInteger("-9007199254740991"))

// console.log(Number.isFinite(123))
// console.log(Number.isFinite(9007199254740992))


// console.log(Number.parseInt("1204px"))


// console.log(Number.parseInt("1204abc456"))
// console.log(Number.parseInt("123.12.12"))
// console.log( typeof Number.parseInt("123.12.12"))

// console.log("hello \t'123' \n`456`")
// console.log('hello "123" `456`')

// let str = [undefined , "", "ab ", "cd ef", 4 , null]
// for (let i=0 ; i<str.length; i++)
// {
//     str[i] && str[i].length && console.log(str[i])
// }

// let str = "zeeshaN"
// console.log(str)
// console.log(str.toUpperCase())
// console.log(str.toLowerCase())

// let str1 = "123.45.6.2"
// Str2 = str1.split(".")
// console.log(Str2)
// console.log(str1[0])

// let text = "Lorem Ipsum Dolor"
// let text1 = text.replace(" ", "-")
// let text2 = text.replaceAll(" ", "-")
// console.log(text)
// console.log(text1)
// console.log(text2)


// let text = "Lorem Ipsum Dolor"
// let words = text.toLowerCase().replaceAll("."," ").replaceAll(","," ").split(' ')
// console.log(words)

// let text = "Lorem Ipsum Dolor"
// console.log(text.includes("z"))
// console.log(text.includes("p"))
// console.log(text.includes("dolor"))

// console.log(text.indexOf("p"))
// console.log(text.indexOf("dolor"))
// console.log(text.lastIndexOf(""))

// let inner = function()
// {
// console.log('inner 1');
// }
// let outer = function(callback)
// {
// console.log('outer 1');

// callback();
// console.log('outer 2');
// }
// console.log('test 1');
// outer(inner);
// console.log('test 2');

// function greet(name)
// {
//     console.log("Hey" , name)
// }

// function forUser(callback)
// {
//     setTimeout(
//     () =>
//     {
//     callback("zeeshan")
//     },5000)
//     console.log("extra code")
// }



// forUser(greet)
// console.log("waiting")
// // console.log(typeof "abc")

// for(let i=2; i<21 ; i+=2)
// {
//     console.log(i)
   

// }


// function factorial(n)
// {
//    return n>1?n*factorial(n-1):1
// }

// console.log(factorial(5))

// function greet(n)
// {
//     console.log("Good Morning", n)
// }
// function abc(callback)
// {
//     return (callback,"zeeshan")
// }

// console.log(abc(greet))

//return statement

// function getTrue()
// {
//     return true
// }
 
// let test = getTrue()
// console.log(test)

// function add(a,b )
// {
//     return console.log(`Addition of ${a} and ${b} is ${a+b}`)
// }
// add(5,10)

// function subtract(a,b )
// {
//     return console.log(`Subtraction of ${a} and ${b} is ${a-b}`)
// }
// subtract(5,10)

// function multiply(a,b )
// {
//     return console.log(`Multiply of ${a} and ${b} is ${a*b}`)
// }
// multiply(5,10)

// function divide(a,b )
// {
//     return console.log(`divison of ${a} and ${b} is ${b/a}`)
// }
// divide(5,10)

// function Exponent(a,b )
// {
//     return console.log(`exponent of ${a} and ${b} is ${b**a}`)
// }
// Exponent(5,10)


// let date1 = new Date(0)
// let date2 = new Date((1000*60*60*10)+(1000*60*5)+(1000*6))
// // console.log(date1.toUTCString())
// // console.log(date2.toUTCString())

// console.log(date2)
// console.log(date2.getTimezoneOffset())
// console.log(date2.toLocaleDateString())
// console.log(date2.toISOString())
// console.log(date2.toUTCString())

//if 7 days < ques solved = 10 marks
// if 7 days < ques solved = 5 marks

// current date - date time of question solved = diff 
// diff < 7 days milsec == 10 marks 
// diff > 7 days millsec == 5 marks 

// date3 = new Date("2020-02-02t20:20:00:000")
// date4 = new Date("2020-02-02t20:20:00:000Z")

// console.log(date3.toLocaleString())
// console.log(date3.toISOString())
// console.log(date3.toUTCString())


// console.log(date4.toLocaleString())
// console.log(date4.toISOString())
// console.log(date4.toUTCString())


// console.log(date3.getTime())
// console.log(date4.getTime())
// console.log(date4.getTime()-date3.getTime())


// console.log(new Date())
// console.log(new Date().toLocaleString())


// let now = Date.now()
// let nowObj = new Date(now)
// console.log(`now:${typeof now}: ${now}`)
// console.log(`now:${typeof nowObj}: ${nowObj}`)

// let date1 = new Date(2020,6)
// let date2 = new Date(2020,6,8)
// let date3 = new Date(2020,6,8,10)
// let date4 = new Date(2020,6,8,10,20)
// let date5 = new Date(2020,6,8,10,20,45)

// console.log(date1.toLocaleString())
// console.log(date2.toLocaleString())
// console.log(date3.toLocaleString())
// console.log(date4.toLocaleString())
// console.log(date5.toLocaleString())

// let date1 = new Date("2022-07-08")
// let date2 = new Date("2022-07-08T10:20:00")
// let date3 = new Date("2022-07-08T10:20:00Z")

// console.log(date1)
// console.log(date1.toLocaleString())
// console.log(date2)
// console.log(date2.toLocaleString())
// console.log(date3)
// console.log(date3.toLocaleString())
// console.log("zee")

// function converter(n)
// {
//     result = n * 60;
//     return result
// }
// console.log(converter(5))


// function even()
// {
//     count = 0;
//     for(let i in g)
//     {
//         if(array[i]%2==0)
//         {
//             count += 1;
//         }
//         else
//         {
//             count += 0;
//         }
//     }
//     return count;
// }

// console.log(even([2,3,4,5,6,7,13,17,21,60,24]))

// function lower(n){

//    let result = n.toLowerCase()
//     return result
// }
// console.log(lower("SHAHNAWAZ"))

// function swap(m,n)
// {
//     let temp;
//     temp = m;
//     m=n;
//     n=temp;

//     console.log(m , n) 
// }
// swap(5,50)

// function odd(arr)
// {
//     let arr2 =[]
//     for(let i in arr)
//     {
//         if(arr[i] % 2 != 0)
//         {
//             arr2.push(arr[i]);
//         }
//         // else
//         //     {
//         //     i += '';
//         // }
//     }
//     return arr2;
// }

// console.log(odd([2,3,6,4,7,22,11]))


// function div(n)
// {
//     if(n%5==0)
//     {
//         let result = n + " is multiple of 5 so its divisible"
//         return result
//     }
    
// }

// console.log(div(550))
// console.log("zeeshan")
// console.log("zeeshan2")

// console.log("zeeshan2")
// console.log("zeeshan2")


// // let a = [10, 20, "en to tre", true, 50];
// // a[4] = a[4] * 2;
// // console.log(a[0]);
// // console.log(a[2]);
// // console.log(a[4]);



// let sampleObject =
// {
// id: 10,
// delay: 20,
// name: "en to tre",
// isPresent: true,
// delay: 50
// };
// sampleObject.delay = sampleObject.delay * 2;
// console.log(sampleObject.id);
// console.log(sampleObject.name);
// console.log(sampleObject.delay);

// let cont =
// {
// tel: "207-662-5412",
// email: "RonaldSMurphy@freepost.org"
// };
// console.log(cont);
// console.log(cont.tel);

// console.log(typeof console);
// console.log(typeof console.log);

// let contact1 =
// {
// "first name": "Ronald"
// };
// contact1["first name"] = "Tim";
// contact1.first name = "Tim"; // SyntaxError: Unexpected identifier
// contact1."first name" = "Tim"; // SyntaxError:

// let contact =
// {
// email_1: "RonaldSMurphy@freepost.org",
// email_2: "rsmurphy@briazz.com"
// };
// for(i=1; i<=2; i++)
// {
// let key = "email_" + i;
// console.log(key);
// console.log(contact[key]);
// }

// let date1 = new Date ("Mon Mar 02 2020 10:00:00")
// console.log("date1", date1)
// let date2 = new Date ("Mon Mar 02 2020 10:00:00")
// console.log(date2)
// let date3 = new Date (" Mar 02 2020 10:00:00")
// console.log(date3)
// let date4 = new Date (" 02  March 2020 10:00:00")
// console.log(date4)

// let start = Date.now()
// for ( i = 0; i <10000000;i++)
// {

// }
// let end = Date.now()
// console.log(end-start)

// let date = new Date("2026-09-14T20:28:00")
// console.log(date.getMonth())
// console.log(date.getDay())
// console.log(date.getDate())
// console.log(date.getHours())
// date.setHours(12)
// console.log(date.getHours())


// let date = new Date("2027-08-02T8:40:00")
// console.log(date.toLocaleDateString())
// console.log(date.toLocaleTimeString())

// let array1 = [10,20,30,10]
// let array2 = ["cat","dog"]
// let array4 = ["100"]
// let array3 = array1.concat(array2,array4)

// console.log(array1)

// console.log(array2)
// console.log(array3)

// delete array3[3]
// console.log(array3)

// console.log(array1.lastIndexOf(10))

// const number = [1,2,3,4,5]
// console.log(number.includes(3))
// console.log(number.includes(1,0))

// const array1 = [1,2,[3,4],[5,[6,7]]]
// const flatt = array1.flat()
// console.log(flatt)
// const flatt1 = array1.flat(infinity)
// console.log(flatt1)


// console.log(array1.toString())
// console.log(array1.join("*"))

// let array1 = ["cat",20,46,45,43,22,12,44,32,100]
// let anyNumber = array1.some((item) => typeof item != "number")
// console.log(anyNumber)


// let array2 = [20,24,45,12,46,1]
// let allPositive = array2.every(item => item > 0)
// console.log(allPositive)

// let array3 = ["cat", 2 ,4,5,6,"dog"]
// let array4 = array3.map((number)=>{
//     if(typeof number === "number")
//     {
//          console.log(number)
//     }
     
// })


// let num = ["cat",100,20,30,50,"dog","1000","ant"]

// let number = num.filter(item => typeof item === "number")
// console.log(number)
// let compare=(first,second)=>{
//     if(first<second)
//     {
//         return -1
//     }
//     else if(first=second)
//     {
//         return 0
//     }
//     else{
//         return 1
//     }
// }
// number.sort(compare)
// console.log(number)
// let words = num.filter(item => typeof item === "string")
// console.log(words)
// words.sort()
// console.log(words)

// let strangObj = num.reduce((a , item , index)=>
// {
//     a[item] = index
//     return a
// },{})

// console.log(strangObj)

// let myPet=["cat","dog","fish","shark"]
// console.log(myPet.includes(item => item.length<3))
// console.log(myPet.includes(item => item.includes("ish")))
// console.log(myPet.includes(item => item.includes("ark")))

// let array = [2,4,59,78,67]
// console.log(array)
// array.push(77)
// console.log(array)

// array.unshift(3)
// console.log()

// array.pop()
// console.log(array)

// let array2 = [2,3,5,6,7]

// array.concat(array2)
// console.log(array)



// function factorial(n,m)
// {
//     return n + m 
// }


// console.log(factorial(6,7))

// console.log("zeeshan")

// let myPets = ["cat", "dog", "canary" , "shark", "cat", "monkey"]
// let p1 = myPets.slice(3)
// console.log(p1)
// let p2 = myPets.slice(-3,-1)
// console.log(p2)
// let p3 = myPets.slice(2,5)
// console.log(p3)
// let p4 = myPets.slice(1)
// console.log(p4)

// let myPets1 =  ["cat", "dog", "canary" , "shark", "cat", "monkey"]
// // let removed = myPets1.splice(2,3)
// // console.log(removed)

// // myPets1.splice(2,0,"reindeer","kingfisher")
// // console.log(myPets1)

// //destruction

// // let [el1 , el2 , el3 ,el4 , el5] = myPets1
// // console.log(el1)
// // console.log(el3)
// // console.log(el5)

// let myPets =["cat","dog"]
// let [Pet1="fish", ,Pet2="shark"] = myPets1
// console.log(Pet1)
// console.log(myPets)

// let array1 = [100,200,300]
// let array2 = [1000,2000]
// let array3 = [10,20,...array1,500,...array2]
// console.log(array1)
// console.log(array2)
// console.log(array3)

// function read(arr)
// {
//     console.log(arr)
// }

// read([...array1])
// read([...array2])
// read([...array3])

// let test =(a,b,c,d) => a+b+c+d
// let array = [10,20,30,40]
// console.log(test(...array))

// let emptySet = new Set()
// console.log(emptySet.size)

// let petSet = new Set(["cat", "dog", "cat"])
// console.log(petSet)

// let petSet = new Set(["cat","dog","hamster"])
// petSet.forEach(value => console.log(value))

// petSet.forEach((value , key) => console.log(`(${value}:${key})`))

// let pettrator = petsSet.values()
// let result = pettrator.next()
// while(!result.done)
// {
//     console.log(result.value)
//     result = pettrator.next()
// }

// let emptyMap = new Map()
// let petsMap = new Map([["cat",1],["dog",2]])
// console.log(emptyMap.size)
// console.log(petsMap)

// console.log(petsMap.get("hamster"))
// petsMap.set("hamster", 6)
// petsMap.delete("hamsters")
// console.log(petsMaps)


// let pet = new Map([["cats",1],["dog",4],["hamster",6]])
// pet.forEach((value,key)=> console.log(`$(key):$(value)`))

// let petitr = pet.values()
// console.log(petitr.next().value)
// console.log(petitr.next().value)
// console.log(petitr.next().value)
// let petitr = pet.keys()
// console.log(petitr.next().value)
// console.log(petitr.next().value)
// console.log(petitr.next().value)

// let petitr = pet.entries()
// let result = petitr.next()
// while(!result.done)
// {
//     console.log(result.value)
// }

// let petsArray = ["cat","dog","hamster"]

// for(let pet of petsArray)
// {
//     console.log(pet)
// }

// let petsSet = ["cat","dog","hamster"]

// for(let pet of petsSet)
// {
//     console.log(pet)
// }

// let petsMap = ["cat","dog","hamster"]

// for(let pet of petsMap)
// {
//     console.log(pet)
// }

// let  vehicle2 = {
//     longitude :"ak2344",
//     latitude : 12.34566,
//     getid: function()
//     {
//         return this.id
//     },
//     newObj:
//     {
//         a:"a"
//     }

// }

// let vehicle = JSON.stringify(vehicle2)
// console.log(vehicle)

// console.log("abc")
// console.log(123)

// let vehicleJSON = `{"id":"Ak678","position":{"longitude":45.7654,"latitude":78.6543}}`
// let vehicle = JSON.parse(vehicleJSON)
// console.log(typeof vehicle)
// console.log( vehicle.position.longitude)
// console.log(vehicle.position.latitude)


// let vehicleJSON = `[{"id":"Ak678","longitude":45.7654,"latitude":78.6543},{"id":"b2678","longitude":45.7654,"latitude":78.6543},{"id":"c2678","longitude":45.7654,"latitude":78.6543}]}`
// let vehicle = JSON.parse(vehicleJSON)
// console.log

// console.log(Math.PI)
// console.log(Math.E)

// console.log(Math.ceil(10.2))
// console.log(Math.floor(10.2))
// console.log(Math.round(10.2))


// console.log(Math.ceil(10.49999))
// console.log(Math.floor(10.49999))
// console.log(Math.round(10.49999))

// console.log(Math.ceil(10.5))
// console.log(Math.floor(10.5))
// console.log(Math.round(10.5))

// let random = (min , max) =>
// {
//     let _min = Math.ceil(min)
//     let _max = Math.ceil(max)
//     return Math.floor(Math.random()*(_max-_min + 1)+_min)
// }
// console.log(random(20,30))

// console.log(Math.abs(-4))
// console.log(Math.abs(10))
// console.log(Math.min(100,20,40,499))
// let number = [100,20.300,10,400]
// console.log(Math.max(...number))


// console.log(Math.pow(2,3))
// console.log(Math.pow(4,2))
// console.log(Math.pow(4,-1))
// console.log(Math.pow(4,-2))
// console.log(Math.pow(4,0.5))
// console.log(Math.pow(-1,0.5))
// console.log(Math.pow(Math.sqrt(36)))
// x = Math.pow(Math.E,2)
// console.log(x)
// console.log(Math.cos(Math.PI/3))
// console.log(Math.cos(Math.PI/4))

// let re1 = new RegExp('c..t')
// let re2 = /c.t/
// console.log(re1.test("cut"))
// console.log(re2.test("coooooot"))
// console.log(re2.test("ct"))
// let re = /c.t/
// console.log(re.exec("haircut"))
// console.log(re.exec("ct"))

// const regex = /(\d{4})-(\d{2})-(\d{2})/;
// const text = "the event is on scheduled for 2026-10-07"
// const result = regex.exec(text)
// console.log(result)

// if(result !== null)
// {
//     console.log(result[0])
//     console.log(result[1])
//     console.log(result[2])
//     console.log(result[3])
// }

// let re = /c.t/
// let str= "dog and cat"
// console.log("match:", str.match(re))
// console.log("search:", str.search(re))
// console.log("replace:", str.replace(re))
// console.log(str)

// let re1 = /ca| ut/
// console.log(re1.exec("cattle"))
// console.log(re1.exec("haircut"))
// console.log(re1.exec("city"))
// let re2 = /c(a|u)t/
// console.log(re2.exec("cattle"))
// console.log(re2.exec("haircut"))
// console.log(re2.exec("city"))

// let re = /o{4,5}ps/
// console.log(re.exec("ops"))
// console.log(re.exec("oooooops"))
// console.log(re.exec("ooops"))

// let re3 = /c[aiu]t/
// console.log(re3.exec("cattle"))
// console.log(re3.exec("cut"))
// console.log(re3.exec("czt"))





// let re4 = /c[^iu]t/
// console.log(re4.exec("cattle"))
// console.log(re4.exec("cut"))
// console.log(re4.exec("czt"))

// let re6 = /^(abc\s){3}$/
// console.log(re6.exec("abc abc abc"))
// console.log(re6.exec("abc abc abc one two three"))
// console.log(re6.exec("abc abcabc"))

// let getItem = function(array,index)
// {
//     return (index > 0 < index < array.length)? array[index] : undefined
// }
// let array = [10,20,80,100]
// console.log(getItem(array,2))


// let array = function(array)
// {
//     return array[Math.floor(Math.random()* array.length)]
// }
// console.log(getRandomItem(array))

// Array.prototype.getRandomItem = function()
// {
//     return this[Math.floor(Math.random()* array.length)]
// }
// console.log(array.getRandomItem())

// 
// console.log("start")
// fetchdata()
// console.log("end")

// function test(a = 1 , b= 2 , c= 3, d = 4)
// {
//     console.log(`a:${a},b:${b},c:${c},d:${d}`)
// }
// test()

// function (...test)
// {
//     let msg = `length: ${arguments.length}, args:`
//     arguments.forEach(arg => {msg += arg+","})
//         console.log(msg)
  
// }
// test(100,200,300)
// test(100)

// function test(first , ...another)
// {
//     let msg = `fist:${first}, length: ${another.length}, args:`
//     another.forEach(arg => {msg += arg}
//         console.log(msg)
// }
// test(100,200,300)
// function sum(...number)
// {
//     return number.reduce((acc , curr))
// }


// "use strict"
// function test()
// {
//     console.log(this)
// }
// test()

// function greet()
// {
//     console.log(this)

// }
// let obj = {name : "zee"}
// greet.call(obj)

// "use strict"
// function showPoint(msg)
// {
//     console.log(`${msg} [${this.x}:${this.y}]`)
// }
// showPoint("coordinates")

// "use strict"
// let point =
// {
//     x:100,
//     y:200
// }

//  function showPoint(msg)
// {
//     console.log(`${msg} [${this.x}:${this.y}:${this.z}]`)
// }
// showPoint.call(point,["coordinates"])

// "use strict"
// let point =
// {
//     x:100,
//     y:200
// }

//  function showPoint(msg)
// {
//     console.log(`${msg} [${this.x}:${this.y}]`)
// }
// let showcoordinates = showPoint.bind(point,'coordinates')
// let show = showPoint.bind(point)
// showcoordinates()
// showcoordinates('point')
// show('point')
// showPoint('test')

// let car1 = {brand:"Vw",color:"blue"}
// let car2 = {brand:"Vy",color:"red"}
// let returnBrand = function()
// {
//     console.log("car brand" + this.brand)
// }

// returnBrand.call(car1)
// returnBrand.call(car2)

// function booktitle(name,author)
// {
//     console.log(name + 'is written by' + author)
//     console.log(this)
// }

// booktitle.apply(["html and Css ","new web"])
// let book = 
// {
//     author :'Mary',
//     getAuthor: function()
//     {
//         return this.author
//     }

// }

// let book2 = { author :'John'}
// let getAuthorCopy = book.getAuthor.bind(book2)
// console.log(getAuthorCopy())
// function fullname(greet)
// {
//     console.log(greet + " " + this.firstName + " " + this.lastName)
// }
// const person1 =
// {
//     firstname : "zeeshan",
//     lastname : "siddiqui"

// }
// const person2 =
// {
//     firstname : "zeeshan",
//     lastname : "siddiqui"

// }
//  let s = new Set([1,30])
//  s.add(500)

// //  for (let e of s)
// //  {
// //     console.log(e)
// //  }
// // console.log(...s)

// // let it = s[Symbol.iterator]()
// // console.log(it.next().value)
// // console.log(it.next().value)
// // console.log(it.next().value)
// // console.log(it.next())

// let almost = 
// {
//     data: [10,20,30,40,90],
//     // iterator: function()
//     [Synmbol.iterator](){

//         let index = -1
//         let data = this.data
//         return{
//             next: function()
//             {
//                 index++
//                 return{
//                     value: data.length === index? undefined: data[index],
//                     done: data.length === index
//                 }
//             }
//         }

       
//     }

// }

// for (let a of almost)
// {
//     console.log(a)
// }
// console.log(...almost)
// console.log([...almost])
    

// function* testGen()
// {
//     for(let i=10;i<=30;i+=10)
//     {
//         yield i
//     }
// }

// let gen = testGen()
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())

// function* testGen()
// {
//     data = [10,30,40]
//     for(let element of data)
//     {
//         yield element
//     }
// }

// let gen = testGen()
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())
// console.log(gen.next())

// let iterable = 
// {
//     data : [10,20,30,40]
//     [Symbol.iterator]: function* ()
//     {
//         for(element of this.data)
//         {
//             yield element
//         }
//     }
// }

// let it = iterable[Symbol.iterator](
//     console.log(it.next())
//     console.log(it.next())
// )

// let factorial = function (range = Infinity)
// {
//     let Last = 1
//     for(let index=1 ; index <= this.range ; index++)
//     {
//         Last *= index
//         yield Last
//     }
// }
// let factorial1 = factorial(5)
// console.log(factorial1.next())



// let p = new Promise ((resolve,reject)
// =>
// {
//     resolve("this is success call")
//     // reject("this is eroor")
// })

// p.then((message)) =>{


// {
//     console.log(message)
// }
// }
// console.log("abc")

// function sum(a,b)
// {
//     console.log(a+b)
// }

// sum(8,5)

// function sub(a,b)
// {
//     console.log(a-b)
// }

// sub(8,5)

// function mul(a,b)
// {
//     console.log(a*b)
// }

// mul(8,


// let inner = function()
// {
//     console.log("inner")
// }

// let outer = function(a)
// {
//     console.log("outer1")
//     a()
//     console.log("outer2")
// }

// console.log("test1")
// outer(inner)
// console.log("test1")


//


//  function inner()
// {
//     console.log("This is inner")
// }

// function outer(callback)
// {
//     console.log("outer1")
//     callback()
//     console.log("outer2")

// }


// console.log("test start")
// outer(inner)
// console.log("test end")


// console.log("-------------")
// console.log("Recursion")

// function factorial(n)
// {
//     return n > 0 ? n * factorial(n-1):1;
// }
// console.log(factorial(6));

// console.log("-------------")


// let a = [10, 20, "en to tre", true, 50]
// a[4] = a[4] * 2
// console.log(a[0])  
// console.log(a[2])  
// console.log(a[4])


// let sampleObject = 
// {
//     id: 10, 
//     delay: 20,
//     name: "en to tre",
//     isPresent: true,
//     delay: 50
// }
// sampleObject.delay = sampleObject.delay * 2
// console.log(sampleObject.id)   
// console.log(sampleObject.name) 
// console.log(sampleObject.delay)  

// let newObj = 
// {
//     id:2345,
//     name:"zeeshan",
//     course :"3rd year"

// }

// newObj.id = 67

// console.log(typeof newObj.id)

// console.log(typeof console.log)

// let contact1 = 
// {
//     tel: "207-662-5412",
//     email: "RonaldSMurphy@freepost.org"
// }
// console.log(contact1)
// console.log(contact1.tel)

// let contact1 = 
// {
//     email_1 : "zee@gmail.com",
//     email_2 : "shah@gmail.com"
// }

// for(let i = 1 ; i<=2;i++)
// {
//     let key = "email_" + i
//     console.log(key)
//     console.log(contact1[key])
// }









// function factoryFunc(name , age , no)
// {
//     return{
//         name:name,
//         age:age,
//         number:no
//     }
// }

// console.log(factoryFunc("Zeeshan", 21, 80906242243))

 

// function getdet(name)
// {
//     return {
//         name:name
//     }
// }

// name1 = getdet("Zeeshan")
// console.log(name1)


// while loop

// let j = 1;
// while(j<=20)
// {

//     console.log(j)
//     j++
// }

// let j = 1;
// while(j<=20)
// {
//     if(j==10)
//     {
//         j++
//         continue;
//     }

//     console.log(j)
//     j++
// }


// let n =0;
// while(n<=10)
// {
//     if(n==5)
//     {
//         n++
//         continue;
//     }
//     console.log(n)
//     n++
// }

// let n = 5 ;
// do{
//     console.log(n)
//     n++
// }
// while(n<5)

// let arr = [20,30,10,70]
// let sum = 0;
// for(let i = 0 ; i< arr.length; i++)
// {
//     sum += arr[i]
// }

// console.log("the sum :", sum )

// let array = [2,3,10,5,6,5,66]
// let sum =0
// for(let i = 0;i<array.length;i++)
// {
//     sum += array[i]

// }

// console.log(sum)
// let n = 7;
// console.log(`Table of ${n}`)

// for (let i = 1;i<=10;i++)
// {
//     // console.log(n, "X", i, "=", n*i)
//     console.log(`${n} X ${i} =  ${n*i}`)
// }

// let array = [1,3,2,6,4,22,3,9,23,43]
// let evenCount = 0;
// let oddCount = 0;
// for(let i=0; i<array.length; i++)
// {
//     if(array[i]%2===0){
//         evenCount++
//     }
//     else{
//         oddCount++
//     }
// }

// console.log(evenCount)

// console.log(oddCount)


// let array = [1,3,2,6,4,22,3,9,23,43]
// let evenCount =0;
// let oddCount = 0;
// for(let i=0; i<array.length; i++)
// {
//     if(array[i]%2!==0){
//         oddCount++
//     }
//     else{
//         evenCount++
//     }
// }
// console.log(oddCount)
// console.log(evenCount)


// // let array = [2,3,4,6,1]
// let evenSum = 0;
// let oddSum = 0;
// for(let i=0; i<array.length; i++)
// {
//     if(array[i]%2===0){
//         evenSum += array[i]
//     }
//     else{
//         oddSum += array[i]
//     }
// }

// console.log(evenSum)

// console.log(oddSum)


// // let fruits =["star fruit", "custurd apple ", "jujube", "mulberry", "waterchestnut"]
// // for(let i = fruits.length-1;i>=0;i--)
// ?

// let fruits =["star fruit", "custurd apple ", "jujube", "mulberry", "waterchestnut"]
// for(let fruit in fruits)
// {
//     console.log(fruits[fruit])
// }

// let array =[0,10,20,30,40, 50, 60 , 70 , 80 ,90 , 100]
// for(let i = 0 ; i<=array.length;i+= 2)
// {
//     console.log(array[i])
// }
// for(let i=array.length-1; i>=0 ;i--)
// {
//     console.log(array[i])
// }

// let array = [4,5,6,7,3,43]
// let sum = 0;
// for(let i = 0 ; i < array.length;i++)
// {
//     sum += array[i];
// }
// console.log(sum)


// let array =[0,10,20,30,40, 50, 60 , 70 , 80 ,90 , 100]
// for(let i = 0 ; i<=array.length;i+= 2)
// {
//     console.log(array[i])
// }
// for(let i=array.length-1; i>=0 ;i--)
// {
//     console.log(array[i])
// }

//  let fruits =["star fruit", "custurd apple ", "jujube", "mulberry", "waterchestnut"]
// for(let fruit in fruits)
// {
//     console.log(fruits[fruit])
// }


// class Customer{
//     constructor(name,age)
//     {
//         this.name = name ;
//         this.pincode = age;
//     }

// }

// let Customer1 = new Customer("Zeeshan", 21)
// console.log(Customer1)

// class Customer{
//     constructor(name,age)
//     {
//         this.name = name ;
//         this.pincode = age;
//     }

// }

// let Customer1 = new Customer("Zeeshan", 21)
// console.log(Customer1)

// class Vehicle
// {
//     constructor(model , years)
//     {
//         this.Modal = model;
//         this.year = years ;
//     }
// }

// let automobile = new Vehicle(3421,2005)

// console.log(automobile)

// class Student 
// {
//     constructor(n , a , c , g , caste)
//     {
//         this.Name = n;
//         this.Age = a;
//         this.Class = c;
//         this.gender = g ;
//         this.caste = caste;
//     }
// }
// let student1 = new Student("Zeeshna", 21 , "bca" , "male", "obc") 
// let student2 = new Student("Nirbhay", 20 , "bcom" , "male", "gen") 
// let student3 = new Student("Amit", 19 , "bba" , "male", "gen") 

// console.log(student2.caste)




// class child extends Guardian
// {
//     constructor(name,age,course)
//     {
//         super(name,age);
//         this.course = course ;
//     }
// }

// let child1 = new child("zeeshan",21 , "BCA")
// console.log(child1)
// let child2 = new child("shahnawaz",22,"mca")
// console.log(child2)

// class Person
// {
//     constructor(name,age)
//     {
//         this.name = name ;
//         this.age = age;
//     }
//     introduce()
//     {
//         console.log(this.name)
//         console.log(this.age)
//     }
// }

// class Student extends Person
// {
//     constructor(name,age,course)
//     {
//         super(name,age);
//         this.course = course;
//     }
//       introduce()
//     {
//         super.introduce();
//       console.log(this.course)
//     }
// }


// class Teacher extends Person
// {
//     constructor(name,age,subject)
//     {
//         super(name,age);
//         this.subject =subject ;
//     }
//       introduce()
//     {
//        super.introduce();
//       console.log(this.subject)
//     }
// }

// let student1 = new Student(" zeeshan",21,"bca")
// let teacher1 = new Teacher("Pankaj",39,"DBMS")

// student1.introduce();
// teacher1.introduce();

// class Vehicle
// {
//     constructor(Speed,tyres,avg)
//     {
//         this.tyre = tyres;
//         this.Speed = Speed;
//         this.avg = avg;
//     }
    
// }

// class Bus extends Vehicle 
// {
//     constructor(Speed,tyres,avg,color)
//     {
//         super(Speed,tyres,avg);
//         this.color = color;
//     }
    
// }

// let bus = new Vehicle("25km",4,40,"yellow")
// // Bus.color("blue")
// console.log(bus)

// let myMap = new Map([["Name","Zeeshan"],["Class","BCA"]])



// console.log(myMap.get("Class"))
// console.log(myMap.set("Age",21))
// console.log(myMap)
// console.log(myMap.size)

// let student =
// {
//     "name": "zeeshan",
//     "age":21

// }

// let stu1 = JSON.stringify(student)
// console.log(stu1)
// console.log(typeof stu1)

// stu2 = JSON.parse(stu1)
// console.log(stu2)
// console.log(typeof stu2)

// let arr = ["apple",'banana','orange']

// let fruit = JSON.stringify(arr)
// console.log(fruit)
// console.log(typeof fruit)


// console.log(Math.ceil(10.4)) // 11
// console.log(Math.floor(10.4)) // 10
// console.log(Math.round(10.4)) //10
// console.log(`------------------
// ------------------`)

// console.log(Math.ceil(10.5)) //11
// console.log(Math.floor(10.5)) //10
// console.log(Math.round(10.5)) // 11

// console.log(`------------------
// ------------------`)

// console.log(Math.ceil(10.9)) // 11
// console.log(Math.floor(10.9)) //10
// console.log(Math.round(10.9)) // 11

// let arr = [10,-5,20,100,130]
// let minimum = Math.min(...arr)
// console.log(minimum)
// let maximum = Math.max(...arr)
// console.log(maximum)

// console.log(Math.pow(2,3))
// console.log(2**3)


// let re1 = new RegExp('c.t')
// let re2 = /c.t/
// console.log(re1.exec("cat")) // -> true
// console.log(re2.test("cut")) // -> true
// console.log(re2.test("ct")) // -> 

// let re = /c.t/
// console.log(re.exec("haircut"))
//  console.log(re.exec("cdt")) 

// let spelling = new RegExp('^[a-zA-Z0-9._%+-]+@gmail\\.com$')
// let result = spelling.exec("zeeshan@gmail.com")
// console.log(result)

let re = /c.t/
let str = "dog and cat"
console.log(str.match(re)) 
console.log(str.search(re)) 
console.log(str.replace(re, 'unicorn')) 
console.log(str) 