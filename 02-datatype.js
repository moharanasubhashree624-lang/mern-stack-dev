//number->
let age = 35
console.log(age)//number
console.log(typeof(age))//number
//bigInt

var a = BigInt("678")
console.log(a)//678n(n is)
console.log(typeof(a))//bigInt

//string

let b = "web bocket"
console.log(b)
console.log(typeof(b))//string

//null
const d=null
console.log(d)
console.log(typeof d)

//undefined

let mysalary
console.log(mysalary)
console.log(typeof mysalary)

//boolean

//let salarycredited = false
//console.log(salarycreadited)
console.log(typeof(salarycreadited))

//symbol

//let y =symoble("hello")
//console.log(y)//symbole("hello")
//console.log(y.description)//hello
//console.log(typeof(y))//symbol

//symbols aree unique
//it is used to create hidden or privet proprties.
//it useful in large size application

//const sym1 = symbol("id")
//cont sym2 = symbol("id")
//console.log(sym===sym2)

//let arr=[36,67,90,32,70,65,64,30,20,29]
//console.log(arr)
//console.log(arr[3])//32
//console.log(arr[6])//64
//console.log

let hari={
    "name" : "hari",
    "pho-no":"35787635"
    "address":"bhubaneswar"
    "carrier":"good"

}
console.log(hari)
console.log(hari["address"])


//function ->
function my-scheduler(){
    console.log("i wake up at 5 am")
    console.log("then take a good eat shower")
    console.log("eat breakfast with a cup of tea")
}

my-scheduler()
my-scheduler()
my-scheduler()