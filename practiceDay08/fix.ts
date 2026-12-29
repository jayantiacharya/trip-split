function clean(text: string) {
      return text.trim();
    }
    function invite(name: string) {
      console.log(`Please come, ${clean(name)}!`);
    }
    const friend = "Hari";
    invite(" Gita ");
    invite(friend);