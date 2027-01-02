interface Flight {
      gate: number;
    }

    interface Boat {
      rower: string;
    }

    function ticket(trip: Flight | Boat) {
      if("gate" in trip){
        return `Gate ${trip.gate}`;
      }
      return `Rower ${trip.rower}`;
    }

    console.log(ticket({ gate: 12 }));
    console.log(ticket({ rower: "Ram" }));


