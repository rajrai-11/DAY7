let a=0;
function test1(){
    let k=1;
    function test2(){

        console.log(k);
        console.log(a);
        var k=0;
        var a=23;
    }
    test2();
}
test1();