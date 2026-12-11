// usage of settimeout means we are using as in future when 
// we are detching for apis then it may take a longer time 
// hence we should not feel that our code is not working 
// properly hence they are using settimeout


const promise_one = new Promise (function(resolve , reject){
    setTimeout(function(){
        resolve({username : "manika" ,password : "123" , email : " manika@gmail.com" })  
    }, 1000);
});



promise_one.then(function(user){
    console.log(user);
})


const promise_two = new Promise( function( resolve , reject){
setTimeout(function() {
    let error = false;
if(!error){
            resolve({username : "manika" ,password : "123" , email : " manika@gmail.com" })  

}
else 
    reject("something went wrong")
}, 1000)
});


promise_two.then(function(user){
console.log(user)
return user.username})
.then(function(username){
console.log(username)
})
.catch(function(error){
console.log(error)
})
.finally(function(){
    console.log("either it is rejected or accepted something is happend it runs always")
});



fetch("https://api.github.com/users/Manikaagarwal143")
.then(function(response){
    return response.json() // reading the response data 
})
.then(function(data){
    console.log(data)
})
.catch ( function(error){
    console.log(error)
})
