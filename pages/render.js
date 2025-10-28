// const btn = document.getElementById('btn');
// btn.onclick = () => {
//     alert(myApi.version);
// };
const btn2 = document.getElementById('btn2');
btn2.onclick = () => {
    myApi.savefile(input.value);
};
const btn3 = document.getElementById('btn3');
btn3.onclick = async() => {
   let data=await myApi.readflie()
   console.log(data,'data')
   alert(data)
};

