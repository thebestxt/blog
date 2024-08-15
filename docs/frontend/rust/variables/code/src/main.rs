fn main() {
    // let mut x = 5;
    // println!("x: {x}");
    // x = 6;
    // print!("x: {x}");

    // #region shadowing
    let x = 5;
    let x = x + 1;
    {
        let x = x * 2;
        println!("x in scope: {x}")
    }
    println!("outer x : {x}")
    // #endregion shadowing
}
