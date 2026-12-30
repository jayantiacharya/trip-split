    const trek = {
      place: "Poon Hill",
      days: 3,
      walkers: ["Sita", "Gita"],
    };
    console.log(trek.place);
    //console.log(trek.walkers[2].toUpperCase()); //walkers[2] retuns undefined
    console.log(trek.walkers[trek.walkers.length - 1].toUpperCase());