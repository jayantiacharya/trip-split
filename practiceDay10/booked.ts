const booked = new Set<number>();
    booked.add(4);
    booked.add(7);
    booked.add(4);
    console.log(booked.size, booked.has(7), booked.has(9));
    booked.delete(7);
    console.log(booked);

