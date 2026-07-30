function det(a,b,c,d,e,f,g,h,i){

    return a*(e*i-f*h)
         - b*(d*i-f*g)
         + c*(d*h-e*g);

}

function resoudre(){

    let a11 = parseFloat(document.getElementById("a11").value);
    let a12 = parseFloat(document.getElementById("a12").value);
    let a13 = parseFloat(document.getElementById("a13").value);

    let a21 = parseFloat(document.getElementById("a21").value);
    let a22 = parseFloat(document.getElementById("a22").value);
    let a23 = parseFloat(document.getElementById("a23").value);

    let a31 = parseFloat(document.getElementById("a31").value);
    let a32 = parseFloat(document.getElementById("a32").value);
    let a33 = parseFloat(document.getElementById("a33").value);

    let b1 = parseFloat(document.getElementById("b1").value);
    let b2 = parseFloat(document.getElementById("b2").value);
    let b3 = parseFloat(document.getElementById("b3").value);

    let D = det(
        a11,a12,a13,
        a21,a22,a23,
        a31,a32,a33
    );

    let D1 = det(
        b1,a12,a13,
        b2,a22,a23,
        b3,a32,a33
    );

    let D2 = det(
        a11,b1,a13,
        a21,b2,a23,
        a31,b3,a33
    );

    let D3 = det(
        a11,a12,b1,
        a21,a22,b2,
        a31,a32,b3
    );

    document.getElementById("delta").innerHTML = D;
    document.getElementById("delta1").innerHTML = D1;
    document.getElementById("delta2").innerHTML = D2;
    document.getElementById("delta3").innerHTML = D3;

    if(D === 0){
        alert("Le déterminant principal est nul. Le système n'a pas de solution unique.");
        return;
    }

    let x1 = D1 / D;
    let x2 = D2 / D;
    let x3 = D3 / D;

    document.getElementById("x1").innerHTML = x1;
    document.getElementById("x2").innerHTML = x2;
    document.getElementById("x3").innerHTML = x3;
}