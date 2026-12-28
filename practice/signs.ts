    const seats = 0;
    const guide = "";
    const people: number = 4;

    console.log(seats || "not counted yet"); 
    console.log(seats ?? "not counted yet");
    console.log(guide || "no guide"); //no guide
    console.log(people > 3 ? "big group" : "small group"); 
