"use strict";
// neu nhu viet binh thuong 
// let check: boolean = true;
// if(check){
//     alert(`xin chao`);
// } else {
//     alert(`tam biet`);
// }
//Object.defineProperty(exports, "__esModule", { value: true });
// su dung generic
function checkGreeting(flag) {
    if (flag) {
        alert(`xin chao`);
    }
    else {
        alert(`tam biet`);
    }
}
checkGreeting(true);
checkGreeting(false);
