function rs(amount: number) {
      return `Rs ${amount}`;
    }
    function line(name: string, paid: number) {
      return `${name} paid ${rs(paid)}`;
    }
    function report(name: string, paid: number) {
      console.log(line(name, paid));
    }
    report("Gita", 4000);

    // Gita paid 4000