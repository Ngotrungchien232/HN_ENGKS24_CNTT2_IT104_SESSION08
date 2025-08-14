// neu nhu viet binh thuong 
// let check: boolean = true;
// if(check){
//     alert(`xin chao`);
// } else {
//     alert(`tam biet`);
// }

// su dung generic
function checkGreeting<T extends boolean> (flag: T): void {
    if(flag) {
        alert(`xin chao`);
    } else{
        alert(`tam biet`);
    }
}

checkGreeting(true);
checkGreeting(false);